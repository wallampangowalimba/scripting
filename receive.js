const amqp = require('amqplib');
const { Client } = require('pg');

async function receiveMessage() {

  const connection = await amqp.connect('amqp://admin:admin123@localhost:5672/');
  const channel = await connection.createChannel();

  const queue = 'hello';
  await channel.assertQueue(queue);

  const client = new Client({
    user: 'postgres',
    host: 'localhost',
    database: 'messages',
    password: 'postgres',
    port: 5432,
  });

  await client.connect();

  console.log("Waiting for messages...");

  channel.consume(queue, async (msg) => {
    const text = msg.content.toString();

    console.log("Received:", text);

    await client.query(
      'INSERT INTO logs(message) VALUES($1)',
      [text]
    );

  }, { noAck: true });
}

receiveMessage();