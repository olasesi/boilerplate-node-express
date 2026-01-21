import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  // A "Ramp-up" scenario
  stages: [
    { duration: '30s', target: 20 }, // Ramp up to 20 users
    { duration: '1m', target: 20 },  // Stay at 20 users
    { duration: '20s', target: 0 },  // Ramp down to 0
  ],
};

export default function () {
  const url = 'http://localhost:3000/api/v1/auth/login';
  const payload = JSON.stringify({
    email: 'test@example.com',
    password: 'password123',
  });

  const params = {
    headers: { 'Content-Type': 'application/json' },
  };

  const res = http.post(url, payload, params);

  // Check if the response was successful
  check(res, {
    'status is 200': (r) => r.status === 200,
    'transaction time < 200ms': (r) => r.timings.duration < 200,
  });

  sleep(1); // Wait 1 second between "user" actions
}