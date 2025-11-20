import { Command } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { ai } from '@/ai/genkit';

const program = new Command();

program
  .name('local-ai-cli')
  .description('A CLI for interacting with local AI models via Ollama.')
  .version('1.0.0');

program
  .command('chat')
  .description('Start an interactive chat session with an AI model.')
  .option('-m, --model <name>', 'The Ollama model to use', 'llama3')
  .action(async (options) => {
    console.log(
      chalk.green(
        `Starting chat with ${chalk.bold(options.model)}. Type 'exit' to end.`
      )
    );

    const modelRef = ai.model(options.model);
    if (!modelRef) {
      console.error(
        chalk.red(
          `Model '${options.model}' is not configured in Genkit. Please check src/ai/genkit.ts`
        )
      );
      return;
    }

    const chatLoop = async () => {
      const { userInput } = await inquirer.prompt([
        {
          type: 'input',
          name: 'userInput',
          message: chalk.blue('You:'),
        },
      ]);

      if (userInput.toLowerCase() === 'exit') {
        console.log(chalk.yellow('Ending chat. Goodbye!'));
        return;
      }

      try {
        process.stdout.write(chalk.yellow('AI: '));
        const { stream } = await ai.generateStream({
          model: options.model,
          prompt: userInput,
        });

        for await (const chunk of stream) {
          process.stdout.write(chunk.text);
        }
        process.stdout.write('\n');
      } catch (error: any) {
        console.error(chalk.red(`\nError: ${error.message}`));
      }

      await chatLoop();
    };

    await chatLoop();
  });

program
  .command('generate')
  .description('Generate text from a single prompt.')
  .argument('<prompt>', 'The prompt to send to the model')
  .option('-m, --model <name>', 'The Ollama model to use', 'llama3')
  .action(async (prompt, options) => {
    try {
      const response = await ai.generate({
        model: options.model,
        prompt: prompt,
      });

      console.log(chalk.green(response.text));
    } catch (error: any) {
      console.error(chalk.red(`Error: ${error.message}`));
    }
  });

program.parse(process.argv);
