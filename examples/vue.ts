// @ts-nocheck -- reference example, not covered by the workspace typecheck.
import { Client, Message } from "@corbie-js/mail";
import { vue } from "@corbie-js/vue";
import { defineComponent, h } from "vue";

// Replace these with your submission credentials from the Corbie dashboard.
const CORBIE_SMTP_HOST = "smtp.corbie.mx";
const CORBIE_USERNAME = "crb_tx_ab12cd34ef56";
const CORBIE_SECRET = "your-submission-secret";

const WelcomeEmail = defineComponent({
  props: { firstName: { type: String, required: true } },
  setup(props) {
    return () =>
      h("html", { lang: "en" }, [
        h("body", [h("h1", `Welcome, ${props.firstName}!`), h("p", "Your account is ready.")]),
      ]);
  },
});

const client = new Client({
  host: CORBIE_SMTP_HOST,
  username: CORBIE_USERNAME,
  secret: CORBIE_SECRET,
});

// @vue-email/render uses vue/server-renderer, so render on the server.
// In Nuxt, call this from a server route instead of a component.
await client.send(
  new Message()
    .from("Acme <noreply@acme.example>")
    .to("customer@example.com")
    .subject("Welcome to Corbie")
    .render(vue(), h(WelcomeEmail, { firstName: "Ada" })),
);

await client.close();
