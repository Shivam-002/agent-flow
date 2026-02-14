//----------------------------------------------------------------------//
//                                                                      //
//                 src\app\_exception-handling\index.ts                 //
//                                                                      //
//----------------------------------------------------------------------//

import { toast } from "sonner";
import ClientError from "./client-error";

export interface ErrorResponseBody {
  message: string;
  errorCode?: string;
  details?: any;
}

//----------------------------------------------------------------------//
//                                                                      //
//                            Error Handler                             //
//                                                                      //
//----------------------------------------------------------------------//
export class ErrorHandler {
  static async handle(error: any): Promise<void> {
    // Server Error
    if (error?.value) {
      this.showServerErrorToast(error.value);
      return;
    }

    // Client Error
    if (error instanceof ClientError) {
      this.showClientErrorToast(error);
      return;
    }

    // Unknown
    toast.error("An unexpected error occurred.", {
      id: "global-client-error-handler",
      description: "Please try again later.",
    });
  }

  private static showClientErrorToast(error: ClientError): void {
    toast.error(error.message, {
      description: error.description,
    });
  }

  private static showServerErrorToast(errorData: ErrorResponseBody): void {
    let description = errorData.message || "An Unknown error occured!";

    toast.error("Error", {
      id: "global-client-error-handler",
      description: description,
    });
  }
}
