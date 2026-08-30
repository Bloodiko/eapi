
const objA = {
  prop1: 'value1',
  prop2: 'value2',
  prop3: 'value3'
}

const objB = {
  prop1: 'value1',
  prop2: 1,
  prop3: [2, "3"]
}

function addFunction<T>() {
  return (value: string) => {
    console.log(`accessing ${value}`);
    return {} as T;
  };
}

function createClient() {
  return {
    _add: addFunction
  }
}

const client = () => {}
