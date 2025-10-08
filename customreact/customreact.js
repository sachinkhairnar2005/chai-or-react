function customRender(reactElement, container) {
  // const domElement = document.createElement(reactElement.type);

  // // Add children (text)
  // domElement.innerHTML = reactElement.children;

  // // Add attributes from props
  // for (const prop in reactElement.props) {
  //   domElement.setAttribute(prop, reactElement.props[prop]);
  // }

  // // Append to container
  // container.appendChild(domElement);

  const domElement =  document.createElement
  (reactElement.type)

  domElement.innerHTML = reactElement.children

  for(const prop in  reactElement.props){
    if(prop == 'children')continue;
    domElement.setAttribute(prop,reactElement.props [prop]);
   
}
  container.appendChild(domElement)

}

// React-like element object
const reactElement = {
  type: 'a',
  props: {
    href: 'http://google.com',
    target: '_blank'
  },
  children: 'Click me to visit Google'
};

// Root container
const mainContainer = document.querySelector('#root');

// Render element
customRender(reactElement, mainContainer);
