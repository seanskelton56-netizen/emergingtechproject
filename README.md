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
- **Generator chaining**: Use Python’s itertools module to chain generators for processing the English works lazily.
- **Trigram Generation**: Uses sliding window approach to create trigrams from the processed text. 
- **Third-order letter approximation**: Usese Shannon's Third-order letter approximation model in conjunction with trigrams to build a model of the English Language.
- **JSON Export**: Exports the Trigram model in the format of a key: trigram, value: frequency of trigram.
    
### `elizachatbot`
- **Pattern Matching**: Identifies key phrases/words in user input using regular expressions and matches to some fixed responses and some dynamic responses.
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
1. Go to [Deployment](https://swordslinger.github.io/emergingtechproject/)
2. Type text into input field at the bottom of the screen.
3. Use the predefined inputs to guide your interaction with the chatbot.

## dependencies
dependencies for trigrams.ipynb as per requirements.txt:

- itertools: Used for efficient data processing 

- collections: Provides efficient data structures.    

- os: Used for handling file directories.

- random: Used for pseudo-randomly generating trigram seeds.

- JSON: Used for exporting trigram model.

dependencies for elizachatbot:
None needed

## License
No Licences

# Acknowledgements
### trigrams.ipynb
- [Third Order Letter Approximation: Shannon's Entropy Paper](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)
- [os.listdir function reference: Python Documentation - os.listdir](https://docs.python.org/3/library/os.html#os.listdir)
- [os.path.join: Python Documentation - os.path.join](https://docs.python.org/3/library/os.path.html#os.path.join)
- [Generators: Real Python - Introduction to Python Generators](https://realpython.com/introduction-to-python-generators/)
- [Python Documentation - Generators](https://docs.python.org/3/howto/functional.html#generators)
- [itertools module: Real Python - itertools module](https://realpython.com/python-itertools/)
- [dropwhile: Python Documentation - itertools.dropwhile](https://docs.python.org/3/library/itertools.html#itertools.dropwhile)
- [takewhile: Python Documentation - itertools.takewhile](https://docs.python.org/3/library/itertools.html#itertools.takewhile)
- [with statement: Real Python - Python with statement](https://realpython.com/python-with-statement/)
- [ChatGPT Share](https://chatgpt.com/share/66ffdf0f-4094-800d-9ae9-63ffb9b20043)
- [Ian McLoughlin's Language Models Notebook](https://github.com/ianmcloughlin/2425_emerging_technologies/blob/main/02_language_models.ipynb)
- [filter: Real Python - filter function](https://realpython.com/python-filter-function/)
- [Sliding Window: Dev.to - Sliding Window Technique](https://dev.to/sanukhandev/the-sliding-window-technique-a-powerful-algorithm-for-javascript-developers-3nfm)
- [Trigram Creation: Ian McLoughlin's Language Models Notebook](https://github.com/ianmcloughlin/2425_emerging_technologies/blob/main/02_language_models.ipynb)
- [NLTK Source Code: NLTK GitHub - nltk/util.py](https://github.com/nltk/nltk/blob/develop/nltk/util.py)

### elizachatbot
- [ELIZA: ACM Paper on ELIZA](https://dl.acm.org/doi/10.1145/365153.365168)
- [Ian McLoughlin's ELIZA Notebook](https://github.com/ianmcloughlin/2425_emerging_technologies/blob/main/03_eliza.ipynb)
- [StackOverflow - Getting a random value from a JavaScript array](https://stackoverflow.com/questions/4550505/getting-a-random-value-from-a-javascript-array)
- [MDN - String.replace()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace)

The following two are sources for commented code that was ultimately not used in the final submission:
- [Decoding Web - JavaScript List Comprehension](https://www.decodingweb.dev/javascript-list-comprehension)
- [MDN - Array.slice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)

