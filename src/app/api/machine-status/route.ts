import machines from "@/data/machines.json";

export const dynamic = "force-dynamic";

type MachineState = "online" | "offline" | "unavailable";

async function checkMachine(url: string): Promise<MachineState> {
  if (!url || url.trim() === "") {
    return "unavailable";
  }

  try {
    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 3000);

    const response = await fetch(url, {
      method: "GET",
      cache: "no-store",
      redirect: "manual",
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    await response.body?.cancel();

    return "online";
  } catch {
    return "offline";
  }
}

export async function GET() {
  const results = await Promise.all(
    machines.map(async (machine) => {
      return {
        id: String(machine.id),
        status: await checkMachine(machine.url),
      };
    })
  );

  const statuses = Object.fromEntries(
    results.map((machine) => [
      machine.id,
      machine.status,
    ])
  );

  return Response.json(
    {
      checkedAt: new Date().toISOString(),
      statuses,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}