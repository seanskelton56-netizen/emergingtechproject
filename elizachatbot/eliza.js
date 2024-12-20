/*
    https://github.com/ianmcloughlin/2425_emerging_technologies/blob/main/03_eliza.ipynb
    All the following code has been adapted from the repository above and is my implementation
    of the ELIZA chatbot based on https://dl.acm.org/doi/10.1145/365153.365168 this paper.
*/


// Declare 'patterns' as constant
// Define 'patterns' as an object containing arrays of objects that are composed of regular expressions and responses. 
// Generative AI used to to create the regular expresions.
const patterns = {
    // Regex and responses for greetings.
    greetingPattern:[
        {   
            // Regular expression to detect if user entered "hello, hi, hey". 
            regex:/\b(hello|hi|hey)(\s+.+)?/i,

            // Responses if a match is detected.
            responses: [
                        "Hello! How are you feeling today?",
                        "Hi there! What’s on your mind?",
                        "Hey! How can I help you?"
                        ],
        }
    ],

    // Regex and responses for feelings.
    feelingPattern: [
        {
            // Regular expression to detect if user entered "I am feeling x".
            regex: /i\s*am\s+(?:feeling\s+)?(.+)/i,

            //Responses parsing 'x' if a match is detected.
            responses:[
                "Why do you think you are {1}?",
                "How long have you felt that way?",
                "What made you feel like {1}?"
            ],
        },
    ],

    // Regex and responses for needing something.
    needPattern:[
        {
            // Regular expression to detect if user entered "I need x".
            regex:/i\s*need\s+(?!to\b)(.+)/i,
            
            // Responses parsing 'x' if a match is detected.
            responses:[
                "Why do you need {1}?",
                "Would getting {1} really help you?",
                "What if you didn’t need {1}?"
            ]
        }
    ],

    // Regex and responses for being reminded of someone.
    reminderPattern:[
        {
            // Regular expression to detect if user entered "you remind me of" 'x'.
            regex: /you\s*remind\s*me\s*of\s*(.+)/i,

            // Responses parsing 'x' if a match is detected.
            responses: [
                        "Why do you think I remind you of {1}?",
                        " What makes you think of {1} when talking to me?",
                        "Is it a good feeling to be reminded of {1}?"

                       ]
        }
    ],
    // Regex and responses for releated to family/parents.
    familyPattern:[
        {
            // Regular expression to detect if user entered "mother, father, family, parent".
            regex: /\b(mother|father|family|parent)\b/i,

            // Responses if a match is detected.
            responses:[
                "Tell me more about your family.",
                "How does that make you feel about your family?",
                "What role does your family play in your thoughts?"
            ]
        }
    ],

    // Regex and responses for apologies.
    sorryPattern: [
        {
             // Regular expression to detect if user entered "sorry/apologize" .
            regex: /\b(sorry|apologize)\b/i,

            // Responses if a match is detected.
            responses: [
                "No need to apologize.",
                "Apologies aren't necessary. Why do you feel that way?",
                "It’s okay to feel that way."
            ]
        }
    ],

    // Regex and responses for farewells.
    goodbyePattern: [
        {
            // Regular expression to detect if user entered "bye, goodbye, exit".
            regex: /(bye|goodbye|exit)/i,

            //  Responses if a match is detected. 
            responses: [
                "Goodbye! Take care.",
                "Thank you for sharing. Goodbye!",
                "Bye! I’m here if you need to talk again"
            ]
        }
    ],
    // Regex and responses for I am satements.
    selfPattern:[
        {
            // Regular expression to detect if user eneterd "I am x"
            regex:/^(?:why.*are|how.*way|what.*like|i\s*am\s*(?:feeling\s*)?)(.+?)\??$/i,

            // Reponses if a match is detected.
            responses:[
                "Why do you think you are {1}?",
                "How long have you felt that way?",
                "What made you feel like {1}?"   
            ]
        }
    ],

    // Regex and responses if other patterns aren't matched.
    generalPattern: [
        {
            // Regular expression catch all if user enters invalid prompt.
            regex: /.+/i,

            // Responses if a match is detected.
            responses: [
                "Can you tell me more?",
                "Why do you say that?",
                "How does that make you feel?",
                "What do you mean by that?",
                "Interesting... go on."
            ]
        }
    ]

}

// Ordering patterns to avoid regular expressions matching responses intended for other patterns.
const patternGroups = [
    'greetingPattern',
    'feelingPattern',
    'needPattern',
    'reminderPattern',
    'familyPattern',
    'sorryPattern',
    'goodbyePattern',
    'selfPattern',
    'generalPattern' 
]


// Function to reflect responses.
function reflect(text){  
    // Method chaining to process text,
    return text
    // Convert to lowercase.
    .toLowerCase()
    // Split the text into a string array of words
    .split(' ')
    // If the word exists in 'reflections' replace with reflected value.
    // If not word remains unchanged.
    .map(word => reflections[word] || word)
    // Converts array of words back into a string.
    .join(' ');
}

// Function to select a suitable response based on the user's input.
function respond(user_input){

    // Removes white space and converts to lowercase.
    const cleanedInput = user_input.trim().toLowerCase()
    
    //console.log("Cleaned input: ", cleanedInput)
    
    // Iterating  through the 'patternsGroup' array of objects.
    for(const group of patternGroups){
        
        // Iterating through the array of pattern objects and access each pattern in the current group.
        for (const pattern of patterns[group]){
            
            //console.log("Testing group:", group);
            //console.log("Testing pattern:", pattern.regex)

            // If the regular expression is part of the current group, apply it to the user's input.
            const match = cleanedInput.match(pattern.regex)
            //console.log("Match result:", match)

            // if a match is found select the appropriate response.
            if(match){
               // console.log("Match found for group:", group)

                // https://stackoverflow.com/questions/4550505/getting-a-random-value-from-a-javascript-array
                // select a pseudo-random response from responses list.
                const response = pattern.responses[Math.floor(Math.random() * pattern.responses.length)]
               // console.log("Selected response: ", response)

                // if the reflected groups contain any strings, insert them into response.
                // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
                if(match.length > 1){
                    
                    const finalResponse = response.replace(/{(\d+)}/g, (_, index) => match[parseInt(index)] || '')
                    // console.log("Final response after replacements: ", finalResponse)
                    // Return modified Response.
                    return finalResponse
                }
                // Return original response as is.
                // console.log("Final response (no replacements): ", response);
                return response
            } // End of if.
        } // End of inner for loop.
    }// End of outer for loop.
    console.log("No match found. Returning default response.")
    // If no suitable response was found, return a default response.
    return 'Im not sure I understand. Can you elaborate'
} //End of function.



// Generative AI used to create this function.
// Function for user to send messages and Eliza to reply.
function sendMessage(){
    // Gets user input from textbox at bottom of the screen.
    const USER_INPUT = document.getElementById("user-input").value.trim()
    
    // If user input is empty do nothing.
    if(!USER_INPUT) return

    //  Once the user input is sent, clear all text.
    const INPUT_FIELD = document.getElementById("user-input")
    INPUT_FIELD.value = ''

    // Appends the user's input to the chat-box.
    const CHATBOX = document.getElementById("chat-box")
    CHATBOX.innerHTML += `
                            <div class="message user-message">
                                <div class="message-content">${USER_INPUT}</div></div>
                                `
    // Generate ELIZA chatbot response append message to chatbox based on user's response.
    const RESPONSE = respond(USER_INPUT)
    CHATBOX.innerHTML += `
                            <div class="message bot-message">
                                <div class="message-content">${RESPONSE}</div>
                            </div>`
    
    // Scrolls to bottom of the screen.
    CHATBOX.scrollTop = CHATBOX.scrollHeight
}

// tests
function testUserInput(){
    // Array of objects containing different test cases.
    const testCases = [
        {
            // Expected responses when user sends "hello" to ELIZA.
            input: "hello",
            expectedResponses: [
                "Hello! How are you feeling today?",
                "Hi there! What’s on your mind?",
                "Hey! How can I help you?"
            ]
        },
        {
            // Expected responses when user sends "I am feeling happy" to ELIZA.
            input: "I am feeling happy",
            expectedResponses: [
                "Why do you think you are happy?",
                "How long have you felt that way?",
                "What made you feel like happy?"
            ]

        },
        {
            // Expected responses when user sends "You remind me of peter" to ELIZA.
            input: "You remind me of peter.",
            expectedResponses:[
                "Why do you think I remind you of peter?",
                "What makes you think of laura when talking to me?",
                "Is it a good feeling to be reminded of peter.?"
            ]
        },
        {
            // Expected responses when user sends "I need to sleep" to ELIZA.
            input: "I need to sleep",
            expectedResponses: [
                "Why do you need sleep?",
                "Would getting to sleep really help you?",
                "What if you didn’t need sleep?"
            ]
        },
        {   
            // Expected responses when user sends "My mother said" to ELIZA.
            input: "My mother said",
            expectedResponses: [
                "Tell me more about your family.",
                "How does that make you feel about your family?",
                "What role does your family play in your thoughts?"
            ]

        },
        {
            // Expected responses when user sends "Sorry about that" to ELIZA.
            input: "Sorry about that.",
            expectedResponses: [
                "No need to apologize.",
                "Apologies aren't necessary. Why do you feel that way?",
                "It’s okay to feel that way."
            ]
        },
        {
            // Expected responses when user sends "Bye for now." to ELIZA.
            input: "Bye for now.",
            expectedResponses:[
                "Goodbye! Take care.",
                "Thank you for sharing. Goodbye!",
                "Bye! I’m here if you need to talk again"
            ]
        },
        {
            // Expected responses when user sends "I had a tough day." to ELIZA.
            input: "I had a tough day.",
            expectedResponses: [
                "Can you tell me more?",
                "Why do you say that?",
                "How does that make you feel?",
                "What do you mean by that?",
                "Interesting... go on."
            ]
        },
        {
            // Expected responses when user sends "I am feeling sad" to ELIZA.
            input: "I am feeling sad",
            expectedResponses: [
                "Why do you think you are sad?",
                "How long have you felt that way?",
                "What made you feel like sad?"   
            ]
        }

    ]

    // Iterates throut test cases
    for (const testCase of testCases) {

        // calls the respond function on the test case.
        const actualResponse = respond(testCase.input)

        // Logs the user input to console.
        console.log(`Testing input: "${testCase.input}"`)

        // Logs the expected responses as a string array.
        console.log(`Expected responses: [${testCase.expectedResponses.join(", ")}]`)

        // logs the actual response from the respond function.
        console.log(`Actual response: "${actualResponse}"`)

        // Checks if the expected responses in the test case match that of the actual response from the respond function.
        if (testCase.expectedResponses.includes(actualResponse)) {
            console.log(`Test Passed for input "${testCase.input}"`)
        } else {
            console.log(`Test Failed for input "${testCase.input}". Expected: "${testCase.expected}", Got: "${actualResponse}"`)            
        }
    }
}

// Uncomment to run tests.
// testUserInput()




            // regex object to store a case insensitive version of the current regular expression.
            // const regex = new RegExp(pattern[0], "i")
                // https://www.decodingweb.dev/javascript-list-comprehension
                // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
                // Get the pars of the user input that matches the regular expression and apply the reflect function.
                // const reflected_groups = match.slice(1).map(group => reflect(group))

                // Replace the index in the response with the reflected group.
                // return reflected_groups.reduce((response, group, index) => {
                   //     return response.replace(`{${index + 1}}`, group)
               // }, response)
           // } else {
           //     return response
           // }
            
            // If there are no reflected groups return the response as is.
             // EO if statement
            //}