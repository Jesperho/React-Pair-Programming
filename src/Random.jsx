import React from 'react';

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function Random(props) {
  const randomValue = getRandomInt(props.min, props.max);

  return (
    <div>
      Random value between {props.min} and {props.max} =&gt; {randomValue}
    </div>
  );
}



export default Random;
