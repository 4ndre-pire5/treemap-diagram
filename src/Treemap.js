import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

function Treemap({ data }) {
  const treemapRef = useRef();
  const legendRef = useRef();

  useEffect(() => {
    if (!data) return;

    const width = 960;
    const height = 570;

    const svg = d3.select(treemapRef.current)
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", [0, 0, width, height]);

    svg.selectAll("*").remove();

    const root = d3.hierarchy(data)
      .sum(d => d.value)
      .sort((a, b) => b.value - a.value);

    d3.treemap().size([width, height]).padding(1)(root);

    const categories = [...new Set(root.leaves().map(d => d.data.category))];
    const color = d3.scaleOrdinal().domain(categories).range(d3.schemeCategory10);

    const nodes = svg.selectAll("g")
      .data(root.leaves())
      .join("g")
      .attr("transform", d => `translate(${d.x0},${d.y0})`);

    const tooltip = d3.select("#tooltip");

    nodes.append("rect")
      .attr("width", d => d.x1 - d.x0)
      .attr("height", d => d.y1 - d.y0)
      .attr("fill", d => color(d.data.category))
      .attr("stroke", "#fff")
      .on("mouseover", function (event, d) {
        tooltip
          .style("opacity", 1)
          .html(
            `<strong>${d.data.name}</strong><br/>
               Categoria: ${d.data.category}<br/>
               Valor: ${d.data.value}`
          )
          .attr("data-value", d.data.value);
      })
      .on("mousemove", function (event) {
        tooltip
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function () {
        tooltip.style("opacity", 0);
      });

    nodes.append("text")
      .attr("x", 4)
      .attr("y", 14)
      .style("font-size", "10px")
      .style("fill", "#000")
      .text(d => d.data.name)
      .call(wrapText);

    function wrapText(text) {
      text.each(function (d) {
        const text = d3.select(this);
        const words = d.data.name.split(/\s+/).reverse();
        const width = d.x1 - d.x0;
        const y = text.attr("y");
        const x = text.attr("x");
        let line = [];
        let lineNumber = 0;
        const lineHeight = 1.1;
        let word;
        let tspan = text.text(null).append("tspan").attr("x", x).attr("y", y);

        while ((word = words.pop())) {
          line.push(word);
          tspan.text(line.join(" "));
          if (tspan.node().getComputedTextLength() > width - 6) {
            line.pop();
            tspan.text(line.join(" "));
            line = [word];
            tspan = text.append("tspan")
              .attr("x", x)
              .attr("y", y)
              .attr("dy", `${++lineNumber * lineHeight}em`)
              .text(word);
          }
        }

        const totalTextHeight = (lineNumber + 1) * 12;
        const rectHeight = d.y1 - d.y0;
        if (totalTextHeight > rectHeight) {
          text.remove();
        }
      });
    }

    // ====================
    // ===== Legenda 3 colunas
    // ====================
    const cols = 3;
    const itemWidth = 150;
    const itemHeight = 25;
    const legendWidth = itemWidth * cols;
    const legendHeight = Math.ceil(categories.length / cols) * itemHeight;

    const legendSvg = d3.select(legendRef.current)
      .attr("width", legendWidth)
      .attr("height", legendHeight);

    legendSvg.selectAll("*").remove();

    const legendItems = legendSvg.selectAll("g")
      .data(categories)
      .join("g")
      .attr("transform", (d, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        return `translate(${col * itemWidth}, ${row * itemHeight})`;
      });

    legendItems.append("rect")
      .attr("width", 20)
      .attr("height", 20)
      .attr("fill", d => color(d))
      .attr("stroke", "#000");

    legendItems.append("text")
      .attr("x", 30)
      .attr("y", 15)
      .text(d => d)
      .style("font-size", "14px");

  }, [data]);

  return (
    <>
      <svg id="treemap" ref={treemapRef}></svg>
      <svg id="legend" ref={legendRef}></svg>
      <div id='tooltip' className='tooltip' style={{ opacity: 0 }}></div>
    </>
  );
}

export default Treemap;