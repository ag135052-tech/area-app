import os
def get_data():
    with open(os.path.join(os.path.dirname(__file__), 'names.txt')) as f:
        names = f.read()
    names = names.strip()
    return names