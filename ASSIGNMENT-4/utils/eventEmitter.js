
import EventEmitter from "events";

const appEvents = new EventEmitter();

// User Registered Event
appEvents.on("user:registered", (user) => {
  console.log(
    `EVENT: New user registered - ${user.name}`
  );
});

// Note Created Event
appEvents.on("note:created", (note) => {
  console.log(
    `EVENT: New note created - ${note.title}`
  );
});

export default appEvents;
