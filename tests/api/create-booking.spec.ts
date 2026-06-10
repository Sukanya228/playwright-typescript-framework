import { expect, test } from '@playwright/test';
import { createBookingPayload } from '../../src/data/api-request/create-booking.payload';
import { postRequest } from '../../src/utils/api-client';

interface CreateBookingResponse {
  bookingid: number;
  booking: typeof createBookingPayload;
}

test('CreateBooking POST returns booking id and matching payload', async ({ request }) => {
  const { response, data: responseBody } = await postRequest<
    typeof createBookingPayload,
    CreateBookingResponse
  >(request, '/booking', createBookingPayload);

  // 1) HTTP-level checks
  expect(response.status(), 'Response status should be 200 OK').toBe(200);
  expect(response.ok(), 'Response should be marked successful').toBeTruthy();

  // 2) Response schema checks
  expect(responseBody).toEqual(
    expect.objectContaining({
      bookingid: expect.any(Number),
      booking: expect.objectContaining({
        firstname: expect.any(String),
        lastname: expect.any(String),
        totalprice: expect.any(Number),
        depositpaid: expect.any(Boolean),
        bookingdates: expect.objectContaining({
          checkin: expect.any(String),
          checkout: expect.any(String),
        }),
        additionalneeds: expect.any(String),
      }),
    })
  );

  
});
