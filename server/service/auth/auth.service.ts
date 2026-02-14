import { ERROR_CODE } from "@/lib/error-code";
import { Prisma } from "@/lib/generated/prisma/client";
import { LoginReqSchema, SignupReqSchema } from "@/lib/schema/auth.schema";
import {
  APIException,
  AuthenticationException,
  BadRequestException,
  InternalServerException,
} from "@/server/exceptions";
import {
  hashPassword,
  verifyPassword,
} from "@/server/service/auth/bcrypt.service";
import { DbContext } from "@/server/type";
import { jwtService } from "./jwt.service";

type SignupContext = DbContext & { body: SignupReqSchema };
type LoginContext = DbContext & { body: LoginReqSchema };

export const signup = async ({ db, body }: SignupContext) => {
  try {
    const passwordHash = await hashPassword(body.password);

    const newUser = await db.user.create({
      data: {
        email: body.email,
        passwordHash,
      },
    });

    const token = jwtService.signToken({
      id: newUser.id,
      email: newUser.email,
    });

    return {
      id: newUser.id,
      email: newUser.email,
      token,
    };
  } catch (error: any) {
    console.error("Eror while signing up : ", error);

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      // Unique constraint failed
      if (error.code === "P2002") {
        throw new BadRequestException(
          `Email ${body.email} is already Registered!`,
          {
            errorCode: ERROR_CODE.USER.EMAIL_ALREADY_REGISTERED,
            details: { email: body.email },
          },
        );
      }
    }

    // Any other unexpected error
    throw new InternalServerException(
      "Internal Server Error while signing you up!",
      {
        errorCode: ERROR_CODE.SERVER.INTERNAL_ERROR,
        details: {
          email: body.email,
        },
      },
    );
  }
};
const login = async ({ db, body }: LoginContext) => {
  try {
    // Find user by email
    const user = await db.user.findUnique({
      where: { email: body.email },
    });

    if (!user) {
      // User not found
      throw new AuthenticationException(
        "Email is not registered, Please signup first!",
        {
          errorCode: ERROR_CODE.USER.EMAIL_NOT_FOUND,
          details: { email: body.email },
        },
      );
    }

    // Verify password
    const isPasswordValid = await verifyPassword(
      body.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new AuthenticationException("Invalid email or password", {
        errorCode: ERROR_CODE.AUTH.INVALID_CREDENTIALS,
        details: { email: body.email },
      });
    }

    // Generate JWT
    const token = jwtService.signToken({
      id: user.id,
      email: user.email,
    });

    return {
      id: user.id,
      email: user.email,
      token,
    };
  } catch (error: any) {
    console.error("Eror while logging in : ", error);

    if (error instanceof APIException) throw error;

    throw new InternalServerException(
      "Internal Server Error while logging in",
      {
        errorCode: ERROR_CODE.SERVER.INTERNAL_ERROR,
        details: { email: body.email },
      },
    );
  }
};

export const authService = {
  login,
  signup,
};
