import { APIRequestContext, APIResponse } from '@playwright/test';

export interface ApiClientResult<TResponse> {
  response: APIResponse;
  data: TResponse;
}

/**
 * Generic POST helper for any endpoint.
 */
export async function postRequest<TRequest, TResponse>(
  request: APIRequestContext,
  endpoint: string,
  payload: TRequest
): Promise<ApiClientResult<TResponse>> {
  const response = await request.post(endpoint, {
    data: payload,
  });

  console.log('Response Status:', response.status());

  const responseBody = (await response.json()) as TResponse;
  console.log('Response Body:', responseBody);

  return { response, data: responseBody };
}
