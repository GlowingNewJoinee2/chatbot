import openai from "./config/open-api.js";
import readlineSync from "readline-sync";
import colors from "colors";

async function main() {
    // const chatCompletion = await openai.createChatCompletion({
    //     model: "gpt-3.5-turbo",
    //     messages: [{role: "user", content: "Hello, how are you?"}],
    // });
    //
    // console.log(chatCompletion.data.choices[0].message.content);

    // const userName = readlineSync.question("May I have your name?");
    // console.log(`Hello ${userName}`);

    console.log(colors.bold.green('Welcome to the Chatbot Program!'));
    console.log(colors.bold.green('You can start chatting with the bot.'));

    const chatHistory = [];
    while(true) {
        const userInput = readlineSync.question(colors.yellow('You: '));

        try {

            const messages = chatHistory.map(([role, content]) => ({role, content}));

            messages.push({
                role: 'user', content: userInput
            });
            const completion = await openai.createChatCompletion({
                model: 'gpt-3.5-turbo',
                messages: messages,
            });

            const completionText = completion.data.choices[0].message.content;
            if (userInput.toLowerCase() === "exit") {
                console.log(colors.bold.green(`Bot: ${completionText}`));
                return;
            }

            console.log(colors.bold.green(`Bot: ${completionText}`));

            //update History with User Input and assistance Response
            chatHistory.push(['user', userInput]);
            chatHistory.push(['assistant', completionText]);
        } catch (e) {
            console.error(colors.red(e.message));
        }
    }
}

main();