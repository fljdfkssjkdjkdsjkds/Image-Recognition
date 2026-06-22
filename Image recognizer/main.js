Webcam.set({
    width: 350,
    height: 300,
    image_format: "png",
    png_quality: 90
})

camera = doccument.getElementById("camera");
Webcam.attach('#camera');

function take_snapshot(){
    Webcam.snap(function(data_uri){
        doccument.getElementById("result").innerHTML = '<img id="captured_image" src="'+data_uri+'"/>';
    });
}

console.log('m15 version:', m15.version);

//classifier = ml5.imageClassifier('https://teachablemachine.withgoogle.com/models/v_sl95BzE/model.json',modelLoaded);

classifier = m15.imageClassifier('https://teachablemachine.withgoogle.com/models/_ybFDJJfQ/',modelLoaded);

function modelLoaded(){
    console.log('Model Loaded!');
}

function check()
{
    img = doccument.getElementById('captured_image');
    classifier.classify(img, gotResult);
}

function gotResult(error, results) {
    if (error) {
        console.error(error);
    } else {
        console.log(results);
        doccument.getElementById("result_object_name").innerHTML = results[0].label;
        doccument.getElementById("result_object_name").innerHTML = result[0].confidence.toFixed(3); 
    }
}
