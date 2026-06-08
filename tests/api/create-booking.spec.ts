import { expect, test } from '@playwright/test';
import { createBookingPayload } from '../../src/data/api-request/create-booking.payload';

test('CreateBooking POST returns booking id and matching payload', async ({ request }) => {
  const response = await request.post('/booking', {
    data: createBookingPayload,
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(responseBody.bookingid).toBeTruthy();

  expect(responseBody.booking).toMatchObject(createBookingPayload);
});
