const amqp = require('amqplib');

async function sendMessage() {
  const connection = await amqp.connect('amqp://admin:admin123@localhost:5672/');
  const channel = await connection.createChannel();

  const queue = 'hello';

  await channel.assertQueue(queue);

  const message = 'Hello from Node + RabbitMQ!';
  channel.sendToQueue(queue, Buffer.from(message));

  console.log("Sent:", message);

  setTimeout(() => {
    connection.close();
  }, 500);
}

sendMessage();