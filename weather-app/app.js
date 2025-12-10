import yargs from 'yargs';
import chalk from 'chalk';

// const yargs = require("yargs");

const argv = yargs(process.argv.slice(2)).parse();
const cityName = chalk.bgYellow.bold;

if (argv.city == 'New York') {
    console.log(cityName('New York:'));
    console.log(chalk.blue('Rainy\n'));
} else if (argv.city == 'Orlando'){
    console.log(cityName("Orlando:"));
    console.log(chalk.yellow("Sunny\n"));
} else if (argv.city == 'St. Louis') {
    console.log(cityName("St. Louis"));
    console.log(chalk.red("awful\n"));
} else {
    console.log("No info. Please try another city");
}