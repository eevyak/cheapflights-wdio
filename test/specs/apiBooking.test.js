const { expect } = require('chai');

const base = 'https://restful-booker.herokuapp.com';
const booking = { firstname: 'Ada', lastname: 'Lovelace', totalprice: 425, depositpaid: true, bookingdates: { checkin: '2030-06-12', checkout: '2030-06-16' }, additionalneeds: 'Breakfast' };

async function request(path, options = {}) {
    const response = await fetch(`${base}${path}`, options);
    const text = await response.text();
    let body; try { body = text ? JSON.parse(text) : undefined; } catch { body = text; }
    return { response, body };
}

//  data type checks 
function assertBooking(actual, expected) {
  // Type checks
  expect(actual.firstname).to.be.a('string');
  expect(actual.lastname).to.be.a('string');
  expect(actual.totalprice).to.be.a('number');
  expect(actual.depositpaid).to.be.a('boolean');
  expect(actual.bookingdates).to.be.an('object');

  // Value checks
  expect(actual).to.include({
    firstname: expected.firstname,
    lastname: expected.lastname,
    totalprice: expected.totalprice,
    depositpaid: expected.depositpaid,
    additionalneeds: expected.additionalneeds,
  });
  expect(actual.bookingdates).to.deep.equal(expected.bookingdates);
}


describe('Restful Booker API', () => {
    let token; let bookingId;
    before(async () => {
        const { response, body } = await request('/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: 'admin', password: 'password123' }) });
        expect(response.status).to.equal(200); expect(body.token).to.be.a('string').and.not.empty; token = body.token;
    });
    //TEST 1: POST /booking creates a booking and asserts all fields
    it('POST /booking creates a booking and asserts all fields', async () => {
        const { response, body } = await request('/booking', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(booking) });
        expect(response.status).to.equal(200); expect(body.bookingid).to.be.a('number').and.greaterThan(0); assertBooking(body.booking, booking); bookingId = body.bookingid;
    });
    //TEST 2: POST /booking rejects malformed JSON (negative)
    it('POST /booking rejects malformed JSON (negative)', async () => {
        const { response } = await request('/booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{invalid' });
        expect(response.status).to.be.within(400, 599);
    });
    //TEST 3: GET /booking/:id returns all created fields
    it('GET /booking/:id returns all created fields', async () => {
        const { response, body } = await request(`/booking/${bookingId}`); expect(response.status).to.equal(200); assertBooking(body, booking);
    });
    //TEST 4: GET /booking/:id returns 404 for an unknown ID (negative)
    it('GET /booking/:id returns 404 for an unknown ID (negative)', async () => {
        expect((await request('/booking/999999999')).response.status).to.equal(404);
    });
    //TEST 5: PUT /booking/:id updates all response fields
    it('PUT /booking/:id updates all response fields', async () => {
        const changed = { ...booking, firstname: 'Grace', totalprice: 515, depositpaid: false, bookingdates: { checkin: '2030-07-01', checkout: '2030-07-05' } };
        const { response, body } = await request(`/booking/${bookingId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', Accept: 'application/json', Cookie: `token=${token}` }, body: JSON.stringify(changed) });
        expect(response.status).to.equal(200); assertBooking(body, changed); Object.assign(booking, changed);
    });
    //TEST 6: PUT /booking/:id denies no-token updates (negative)
    it('PUT /booking/:id denies no-token updates (negative)', async () => {
        const { response } = await request(`/booking/${bookingId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(booking) }); expect(response.status).to.equal(403);
    });
    //TEST 7: DELETE /booking/:id deletes a booking and it becomes unavailable
    it('DELETE /booking/:id deletes a booking and it becomes unavailable', async () => {
        const { response } = await request(`/booking/${bookingId}`, { method: 'DELETE', headers: { Cookie: `token=${token}` } }); expect(response.status).to.equal(201);
        expect((await request(`/booking/${bookingId}`)).response.status).to.equal(404);
    });
    //TEST 8: DELETE /booking/:id denies no-token deletion (negative)
    it('DELETE /booking/:id denies no-token deletion (negative)', async () => {
        expect((await request('/booking/1', { method: 'DELETE' })).response.status).to.equal(403);
    });
});
