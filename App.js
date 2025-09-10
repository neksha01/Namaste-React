const parent=React.createElement("div",
   {id:"parent"},
   [  React.createElement(
   "div",
   {id:"Child"},
   [React.createElement("h1",{},"I am H1 Tag"),
    React.createElement("h2",{},"I am H2 Tag")
   ]
),  React.createElement(
   "div",
   {id:"Child"},
   [React.createElement("h1",{},"I am H1 Tag"),
    React.createElement("h2",{},"I am H2 Tag")
   ]
)]
 
)


// const heading= React.createElement("h1",{id:"heading"},"Hello from ReactJs");
   const root=ReactDOM.createRoot(document.getElementById("root"));
   root.render(parent);