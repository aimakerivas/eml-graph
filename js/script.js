const nodes = [
  { id: "eml", group: "core" },
  { id: "exp", group: "func" },
  { id: "ln", group: "func" },
  { id: "x", group: "var" },
  { id: "y", group: "var" },
  { id: "sin", group: "extra" },
  { id: "cos", group: "extra" }
];

const links = [
  { source: "x", target: "exp" },
  { source: "exp", target: "eml" },
  { source: "y", target: "ln" },
  { source: "ln", target: "eml" },

  // extras
  { source: "x", target: "sin", extra: true },
  { source: "x", target: "cos", extra: true }
];

const svg = d3.select("#graph");
const width = +svg.attr("width");
const height = +svg.attr("height");

const simulation = d3.forceSimulation(nodes)
  .force("link", d3.forceLink(links).id(d => d.id).distance(120))
  .force("charge", d3.forceManyBody().strength(-300))
  .force("center", d3.forceCenter(width / 2, height / 2));

const link = svg.append("g")
  .selectAll("line")
  .data(links)
  .enter().append("line")
  .attr("class", "link");

const node = svg.append("g")
  .selectAll("circle")
  .data(nodes)
  .enter().append("circle")
  .attr("r", 20)
  .attr("class", d => d.group)
  .call(d3.drag()
    .on("start", dragstarted)
    .on("drag", dragged)
    .on("end", dragended))
  .on("click", highlightPath);

const label = svg.append("g")
  .selectAll("text")
  .data(nodes)
  .enter().append("text")
  .text(d => d.id)
  .attr("font-size", 12)
  .attr("text-anchor", "middle");

simulation.on("tick", () => {
  link
    .attr("x1", d => d.source.x)
    .attr("y1", d => d.source.y)
    .attr("x2", d => d.target.x)
    .attr("y2", d => d.target.y);

  node
    .attr("cx", d => d.x)
    .attr("cy", d => d.y);

  label
    .attr("x", d => d.x)
    .attr("y", d => d.y + 4);
});

function dragstarted(event, d) {
  if (!event.active) simulation.alphaTarget(0.3).restart();
  d.fx = d.x;
  d.fy = d.y;
}

function dragged(event, d) {
  d.fx = event.x;
  d.fy = event.y;
}

function dragended(event, d) {
  if (!event.active) simulation.alphaTarget(0);
  d.fx = null;
  d.fy = null;
}

function highlightPath(event, d) {
  link.classed("highlight", l => 
    l.source.id === d.id || l.target.id === d.id
  );
}

function toggleExtras() {
  svg.selectAll(".extra")
    .transition()
    .style("opacity", function() {
      return this.style.opacity == 0 ? 0.4 : 0;
    });
}