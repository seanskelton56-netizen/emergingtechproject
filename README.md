# Emerging Technologies Project
This repository contains my submission for the Emerging Technologies module as part of the Bachelor of Science (Honours) in Computing and Software Development.

## Table of Contents
- [Introduction](#introduction)
- [Features](#features)
- [Installation and Usage](#installation-and-usage)
- [Dependencies](#dependencies)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## Introdctuion
This repository contains two projects:
1. **trigrams.ipynb**: This uses Shannon's third
order letter approximation model to build a trigram model that is run against a text file containing an English dictionary and exports this model to JSON format.

2. **ELIZA Chatbot**: An implementation based on Joseph Weizenbaum's paper that uses regex pattern matching, substitution and reflections on user input to simulate an environment
similar to talk therapy.

## Features
### `trigrams.ipynb`
- **Trigram Generation**: Uses Shannon's third-order letter approximation model to
      generate trigrams, predicting the next letter based on the weights of the last two letters
      in the sequence.
- **Trigram Extraction**: Starts with the trigram 'TH" and uses a sliding window approach to            extract subsequent trigrams from the input text.
- **JSON Export**: Exports the Trigram model in the format of a key: trigram, value: frequency of        trigram.
    
list of features for elizachatbot:
- **Pattern Matching**: Identifies key phrases/words in user input using regular                        expressions and matches to some fixed responses and some dynamic responses.
- **Reflective Responses**: Reflects user input to mimic talk therapy.
- **Deployment**: Deploy to GitHub Pages for easy interaction.

## Installation and Usage
Step by step instructions how to run trigrams.ipynb.
1. Clone the repository:
   ```bash
   git clone https://github.com/swordslinger/emergingtechproject
2. Navigate to the project directory:
    ```bash
    cd emergingtechproject
3. Install dependencies from requirements.txt:
   ```bash
    pip install -r requirements.txt
4. Install Jupyter Notebook:
   ```bash
    pip install notebook
5. Start Jupyter notebook:
    ```bash
    jupyter notebook.
Restart the kernel.
Run all cells.

Step by step instructions how to run elizachatbot
1. Go to [URL].
2. Type text into input field at the bottom of the screen.
3. Use the predefined inputs to guide your interaction with the chatbot.

## dependencies
dependencies for trigrams.ipynb as per requirements.txt:

- itertools: USED for efficient data processing 

- collections: fProvides efficient data structures.    

- os: Used for handling file directories.

- random: Used for pseudo-randomly generating trigram seeds.

- JSON: Used for exporting trigram model.

dependencies for elizachatbot:
None needed




## License
No Licences

# Acknowledgements
trigrams.ipynb
Third Order Letter Approximation: https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf
os.listdir function reference: https://docs.python.org/3/library/os.html#os.listdir
os.path.join: https://docs.python.org/3/library/os.path.html#os.path.join
Generators: https://realpython.com/introduction-to-python-generators/
            https://docs.python.org/3/howto/functional.html#generators
itertools module: https://realpython.com/python-itertools/
Dropwhile: https://docs.python.org/3/library/itertools.html#itertools.dropwhile
Takewhile: https://docs.python.org/3/library/itertools.html#itertools.takewhile
with statement: https://realpython.com/python-with-statement/
https://chatgpt.com/share/66ffdf0f-4094-800d-9ae9-63ffb9b20043
https://github.com/ianmcloughlin/2425_emerging_technologies/blob/main/02_language_models.ipynb
Filter: https://realpython.com/python-filter-function/
Sliding window: https://dev.to/sanukhandev/the-sliding-window-technique-a-powerful-algorithm-for-javascript-developers-3nfm Trigram creation: 
                https://github.com/ianmcloughlin/2425_emerging_technologies/blob/main/02_language_models.ipynb 
NLTK source code: https://github.com/nltk/nltk/blob/develop/nltk/util.py

elizachatbot
ELIZA: https://dl.acm.org/doi/10.1145/365153.365168 <br>
       https://github.com/ianmcloughlin/2425_emerging_technologies/blob/main/03_eliza.ipynb
https://stackoverflow.com/questions/4550505/getting-a-random-value-from-a-javascript-array
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace

The following two are sources for commented code that was ultimately not used in the final submission.
https://www.decodingweb.dev/javascript-list-comprehension
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice

            



