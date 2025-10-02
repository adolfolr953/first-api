// CLI
// Allow handle Kodemia's Source
// - koders
// add (koders add --name=[name] --email=[email])
// rm (koders rm --id=[id])
// ls
// - mentors
// - generations

const db = require("./src/lib/db");
const getArgValue = require("./src/lib/getArgValue");
const kodersUseCase = require("./src/usecase/koders.usecase");
const koderActions = require("./src/commands/koders.commands");
//const

const resource = process.argv[2]; //koders, mentors, generations
const action = process.argv[3]; //add, rm, ls

const allowedActions = {
  koders: koderActions,
  mentors: {},
  generations: {},
};

db.connect()
  .then(async () => {
    console.log("DB connected");

    const resourceActions = allowedActions[resource];

    if (!resourceActions) {
      console.error(`UNKOWN RESOURCE ${resource}`);
      process.exit(3);
    }

    const requestedAction = resourceActions[action];

    if (!requestedAction) {
      console.error(`UNKNOWN ACTION ${action}`);
      process.exit(2);
    }

    await requestedAction();
  })

  .catch((error) => {
    console.error("DB conection error: ", error);
    process.exit(1);
  });

// Promises
// objects that represents the ending or fail of an async operation
// status:
// - pending
// - resuelta / fulfilled .then(function (result))
// - rejected .catch(function (error))
