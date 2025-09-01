var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_LN_kab_1 = new ol.format.GeoJSON();
var features_LN_kab_1 = format_LN_kab_1.readFeatures(json_LN_kab_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LN_kab_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LN_kab_1.addFeatures(features_LN_kab_1);
var lyr_LN_kab_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LN_kab_1, 
                style: style_LN_kab_1,
                popuplayertitle: 'LN_kab',
                interactive: true,
                title: '<img src="styles/legend/LN_kab_1.png" /> LN_kab'
            });
var format_FIX_SPAB_DIY_2 = new ol.format.GeoJSON();
var features_FIX_SPAB_DIY_2 = format_FIX_SPAB_DIY_2.readFeatures(json_FIX_SPAB_DIY_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FIX_SPAB_DIY_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FIX_SPAB_DIY_2.addFeatures(features_FIX_SPAB_DIY_2);
var lyr_FIX_SPAB_DIY_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FIX_SPAB_DIY_2, 
                style: style_FIX_SPAB_DIY_2,
                popuplayertitle: 'FIX_SPAB_DIY',
                interactive: true,
    title: 'FIX_SPAB_DIY<br />\
    <img src="styles/legend/FIX_SPAB_DIY_2_0.png" /> Sekolah Dasar<br />\
    <img src="styles/legend/FIX_SPAB_DIY_2_1.png" /> Sekolah Luar Biasa<br />\
    <img src="styles/legend/FIX_SPAB_DIY_2_2.png" /> Sekolah Menengah Atas<br />\
    <img src="styles/legend/FIX_SPAB_DIY_2_3.png" /> Sekolah Menengah Pertama<br />' });

lyr_ESRISatellite_0.setVisible(true);lyr_LN_kab_1.setVisible(true);lyr_FIX_SPAB_DIY_2.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_LN_kab_1,lyr_FIX_SPAB_DIY_2];
lyr_LN_kab_1.set('fieldAliases', {'WA': 'WA', 'WA_1': 'WA_1', 'AGS_B1': 'AGS_B1', });
lyr_FIX_SPAB_DIY_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'OID_': 'OID_', 'Name': 'Name', 'Kabupaten': 'Kabupaten', 'Sumber_Dan': 'Sumber_Dan', 'Tahun': 'Tahun', 'Tingkatan': 'Tingkatan', });
lyr_LN_kab_1.set('fieldImages', {'WA': 'TextEdit', 'WA_1': 'TextEdit', 'AGS_B1': 'Range', });
lyr_FIX_SPAB_DIY_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'OID_': 'TextEdit', 'Name': 'TextEdit', 'Kabupaten': 'TextEdit', 'Sumber_Dan': 'TextEdit', 'Tahun': 'TextEdit', 'Tingkatan': 'TextEdit', });
lyr_LN_kab_1.set('fieldLabels', {'WA': 'hidden field', 'WA_1': 'hidden field', 'AGS_B1': 'hidden field', });
lyr_FIX_SPAB_DIY_2.set('fieldLabels', {'OBJECTID': 'hidden field', 'OID_': 'hidden field', 'Name': 'no label', 'Kabupaten': 'no label', 'Sumber_Dan': 'no label', 'Tahun': 'no label', 'Tingkatan': 'no label', });
lyr_FIX_SPAB_DIY_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});