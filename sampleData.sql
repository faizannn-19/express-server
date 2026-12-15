INSERT INTO users (name, email)
VALUES ('Faizan', 'faizan@example.com');

INSERT INTO buses (busNumber, totalSeats, availableSeats)
VALUES ('KA01AB1234', 40, 25),
       ('KA09AB5678', 30, 5);

INSERT INTO bookings (seatNumber)
VALUES (12);

INSERT INTO payments (amountPaid, paymentStatus)
VALUES (500.00, 'Success');

SELECT * FROM users;
SELECT * FROM buses WHERE availableSeats > 10;