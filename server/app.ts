import { Elysia } from "elysia";
import logixlysia from "logixlysia";
import { ERROR_CODE } from "../lib/error-code";
import { SERVER_LOG_FILEPATH } from "./constant.server";
import {
  APIException,
  AuthenticationException,
  BadRequestException,
  InternalServerException,
} from "./exceptions";
import { dbPlugin } from "./plugin/db.plugin";
import { authRoutes } from "./route/auth.route";
import { userRoutes } from "./route/user.route";
import { workflowRoutes } from "./route/workflow.route";
import { blockService } from "./service/workflow/block.workflow.service";
import { statusRoutes } from "./route/status.route";
import { cookie } from "@elysiajs/cookie";

export const app = new Elysia({ prefix: "/api" })
  .use(cookie())
  .use(
    logixlysia({
      config: {
        showStartupMessage: true,
        startupMessageFormat: "simple",
        timestamp: {
          translateTime: "yyyy-mm-dd HH:MM:ss.SSS",
        },
        logFilePath: SERVER_LOG_FILEPATH,
        ip: true,
        customLogFormat:
          "{now} {level} {duration} {method} {pathname} {status} {message} {ip}",
      },
    }),
  )
  .error({
    BadRequestException,
    AuthenticationException,
    InternalServerException,
  })
  .onError(({ code, error, status }) => {
    if (code === ERROR_CODE.VALIDATION) {
      return status(422, {
        message: "Validation failed",
        errorCode: code,
        details: {
          errors: error.all,
        },
      });
    }

    if (error instanceof APIException) {
      return status(error.status, {
        message: error.message,
        errorCode: error.errorCode,
        details: error.details,
      });
    }

    return status(500, {
      message: "An unknown error occurred",
      errorCode: ERROR_CODE.SERVER.INTERNAL_ERROR,
    });
  })
  .use(dbPlugin)
  .use(async (app) => {
    await blockService.create(app.decorator.db);
    return app;
  })
  .use(authRoutes)
  .use(userRoutes)
  .use(workflowRoutes)
  .use(statusRoutes);

export type App = typeof app;
