/*
 * The MIT License
 *
 * Copyright 2026 Crow281.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
import type { UserConfig } from "vite";
import { defineConfig } from "vitest/config";

/**
 * The basic configuration object this project is using for Vitest.
 * Vitest is used to run unit tests and
 * ensure all the code is still working correctly.
 */
const config: UserConfig = defineConfig({
    //Options for the tsts.
    test: {
        //List of glob patterns for scripts being used as unit tests.
        include: [
            //Select the test files in the test folder of each package in the monorepo.
            "packages/*/tests/**/*.{test,spec}.?(c|m)[jt]s?(x)",
        ],

        //List of glob patterns to NOT test,
        //even if they are part of a glob pattern in include.
        exclude: [],

        //Makes vitest give a report, containing an
        //overview of how much code
        //is and isn't covered by unit tests.
        coverage: {
            //Which tool to measure tested code with.
            provider: "v8",

            //What formats to generate the report with.
            //Whether the report should be simple text
            //or something prettier like HTML.
            reporter: [
                //Reports as simple text.
                //Better if you just want a quick glance.
                "text",

                //Reports in a pretty HTML file.
                //Better if you need to look at a large project in detail.
                "html",
            ],

            //Maximum percentage of code out of 100
            //allowed to not be covered by unit testing.
            thresholds: {
                lines: 80,
                functions: 80,
                branches: 70,
                statements: 80,
            }
        },

        //What kind of environment we expect vitest to run in.
        environment: "node",
    },
    //Tells Vitest how to resolve paths.
    resolve: {
        //Tell Vitest to look for the nearest
        //tsconfig file to determine import paths.
        tsconfigPaths: true,
    },
});

//Provide the configuration object.
export default config;
