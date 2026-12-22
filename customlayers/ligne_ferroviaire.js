{
  const url =
    "https://geobretagne.fr/geoserver/sncf/wfs?service=WFS&version=2.0.0" +
    "&request=GetFeature&typeNames=sncf:ligne_ferroviaire" +
    "&outputFormat=application/json&srsName=EPSG:4326" +
    "&CQL_FILTER=BBOX(geometry,-5.2,47.2,-1,48.95,%27EPSG:4326%27)";

  const lineStyle = (color, lineDash) =>
    new ol.style.Style({
      stroke: new ol.style.Stroke({ color, width: 4, lineDash, lineCap: "butt" }),
    });

  const styles = new Map([
    ["Exploitée", lineStyle("#00796b")],
    ["Transférée en voie de service", lineStyle("#3656b3", [12, 3])],
    ["Neutralisée", lineStyle("#c56a00", [7, 4])],
    ["Fermée", lineStyle("#b42343", [4, 4])],
    ["Fermée et mise à disposition de tiers", lineStyle("#80429a", [9, 3, 2, 3])],
    ["Déclassée vendue", lineStyle("#535d69", [2, 4])],
  ]);

  const legend = {
    items: Array.from(styles, ([statut, style]) => ({
      label:
        statut === "Fermée et mise à disposition de tiers"
          ? "Fermée, confiée à des tiers"
          : statut,
      geometry: "LineString",
      styles: [style],
    })),
  };

  const defaultStyle = lineStyle("#777777");
  const layer = new ol.layer.Vector({
    source: new ol.source.Vector({ url, format: new ol.format.GeoJSON() }),
    style: (feature) => styles.get(feature.get("statut")) || defaultStyle,
  });

  new CustomLayer("ligne_ferroviaire", layer, legend);
}
