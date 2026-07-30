function customRender(element, container) {
  let domelement = document.createElement(element.type);
  for (const prop in element.props) {
    if (prop === "children") continue;
    else {
      domelement.setAttribute(prop, element.props[prop]);
    }
  }
  domelement.innerHTML = element.children;
  container.appendChild(domelement)
}
let domelement = {
  type: "a",
  props: {
    href: "https://google.com",
    target: "_blank",
  },
  children: "click me to visit google",
};
let container = document.querySelector("#root");
customRender(domelement, container);
