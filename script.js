function startYoga() {

    alert(
        "🧘 Welcome to Yoga Awareness!\n\n" +
        "Take a deep breath, relax your body, " +
        "and begin your yoga journey."
    );
}


function showPose(pose) {

    let information = "";

    if (pose === "Tadasana") {

        information =
            "Tadasana (Mountain Pose)\n\n" +
            "A standing posture that focuses on " +
            "alignment, balance and body awareness.";
    }

    else if (pose === "Vrikshasana") {

        information =
            "Vrikshasana (Tree Pose)\n\n" +
            "A balancing posture that encourages " +
            "stability and concentration.";
    }

    else if (pose === "Bhujangasana") {

        information =
            "Bhujangasana (Cobra Pose)\n\n" +
            "A gentle backbend that can help develop " +
            "back strength and flexibility.";
    }

    else if (pose === "Balasana") {

        information =
            "Balasana (Child's Pose)\n\n" +
            "A resting posture commonly used for " +
            "relaxation and gentle stretching.";
    }

    else if (pose === "Adho Mukha Svanasana") {

        information =
            "Adho Mukha Svanasana\n\n" +
            "Also known as Downward-Facing Dog. " +
            "It involves the arms, legs and back.";
    }

    else if (pose === "Sukhasana") {

        information =
            "Sukhasana (Easy Pose)\n\n" +
            "A comfortable seated posture often used " +
            "for breathing and meditation.";
    }

    alert(information);
}


function submitForm(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Thank you, " + name +
        "! 🧘\n\nYour message has been received."
    );

    document.querySelector("form").reset();
}


window.addEventListener("load", function () {

    console.log(
        "Yoga Awareness website loaded successfully!"
    );

});
