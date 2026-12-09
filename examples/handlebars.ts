// @ts-nocheck -- reference example, not covered by the workspace typecheck.
import { handlebars } from "@corbie-js/handlebars";
import { Client, Message } from "@corbie-js/mail";

// Replace these with your submission credentials from the Corbie dashboard.
const CORBIE_SMTP_HOST = "smtp.corbie.mx";
const CORBIE_USERNAME = "crb_tx_ab12cd34ef56";
const CORBIE_SECRET = "your-submission-secret";

const SOURCE = `
<h1>Welcome, {{firstName}}!</h1>
<p>Your account is ready.</p>
`;

const client = new Client({
  host: CORBIE_SMTP_HOST,
  username: CORBIE_USERNAME,
  secret: CORBIE_SECRET,
});

await client.send(
  new Message()
    .from("Acme <noreply@acme.example>")
    .to("customer@example.com")
    .subject("Welcome to Corbie")
    .render(handlebars(), { source: SOURCE, data: { firstName: "Ada" } }),
);

await client.close();
