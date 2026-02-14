import { OpenRouterProvider } from "../modules/llm/providers/openrouter.provider";
import { DbContext } from "../type";

type StatusContext = DbContext;

const status = async ({ db }: StatusContext) => {
  const results = {
    backend: "operational",
    database: "down",
    llm: "down",
  };

  // Db Status
  try {
    await db.$queryRaw`SELECT 1`;
    results.database = "operational";
  } catch (err: any) {
    results.database = "down";
  }

  // OpenRouter Status
  try {
    const openRouter = new OpenRouterProvider();

    await Promise.race([
      openRouter.generate({
        model: "openrouter/free",
        prompt: "respond with 'ok'",
        maxTokens: 5,
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Timeout")), 5000),
      ),
    ]);

    results.llm = "operational";
  } catch (error) {
    console.log("Error : ", error);

    results.llm = "down";
  }

  return results;
};

export const statusService = {
  status: status,
};
