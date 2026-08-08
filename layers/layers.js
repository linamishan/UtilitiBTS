var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Seksyen_2 = new ol.format.GeoJSON();
var features_Seksyen_2 = format_Seksyen_2.readFeatures(json_Seksyen_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Seksyen_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Seksyen_2.addFeatures(features_Seksyen_2);
var lyr_Seksyen_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Seksyen_2, 
                style: style_Seksyen_2,
                popuplayertitle: 'Seksyen',
                interactive: true,
                title: '<img src="styles/legend/Seksyen_2.png" /> Seksyen'
            });
var format_Utility_3 = new ol.format.GeoJSON();
var features_Utility_3 = format_Utility_3.readFeatures(json_Utility_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Utility_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Utility_3.addFeatures(features_Utility_3);
var lyr_Utility_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Utility_3, 
                style: style_Utility_3,
                popuplayertitle: 'Utility',
                interactive: true,
    title: 'Utility<br />\
    <img src="styles/legend/Utility_3_0.png" /> Injap Bekalan Air<br />\
    <img src="styles/legend/Utility_3_1.png" /> Menara<br />\
    <img src="styles/legend/Utility_3_2.png" /> Peti Switch<br />\
    <img src="styles/legend/Utility_3_3.png" /> Pili Bomba<br />\
    <img src="styles/legend/Utility_3_4.png" /> <br />' });

lyr_GoogleMaps_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_Seksyen_2.setVisible(true);lyr_Utility_3.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_GoogleSatellite_1,lyr_Seksyen_2,lyr_Utility_3];
lyr_Seksyen_2.set('fieldAliases', {'Seksyen': 'Seksyen', 'BilLot': 'BilLot', });
lyr_Utility_3.set('fieldAliases', {'Nama': 'Nama', 'JnUtiliti': 'JnUtiliti', 'Kategori': 'Kategori', 'Agensi': 'Agensi', });
lyr_Seksyen_2.set('fieldImages', {'Seksyen': 'TextEdit', 'BilLot': 'TextEdit', });
lyr_Utility_3.set('fieldImages', {'Nama': 'TextEdit', 'JnUtiliti': 'TextEdit', 'Kategori': 'TextEdit', 'Agensi': 'TextEdit', });
lyr_Seksyen_2.set('fieldLabels', {'Seksyen': 'header label - visible with data', 'BilLot': 'header label - visible with data', });
lyr_Utility_3.set('fieldLabels', {'Nama': 'header label - visible with data', 'JnUtiliti': 'header label - visible with data', 'Kategori': 'header label - visible with data', 'Agensi': 'header label - visible with data', });
lyr_Utility_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});