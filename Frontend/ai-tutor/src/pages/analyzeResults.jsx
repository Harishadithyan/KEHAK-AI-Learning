export function analyzeResults(results) {

    let topics = {};
    
    results.forEach((r) => {

        if (!topics[r.topic]) {
            topics[r.topic] = { correct:0, total:0 };
        }

        topics[r.topic].correct += r.correct;
        topics[r.topic].total += r.correct + r.wrong;

    });

    let analysis = [];

    for (let topic in topics){

        let accuracy = (topics[topic].correct / topics[topic].total) * 100;

        let level = "Average";

        if(accuracy > 75){
            level = "Strong";
        }else if(accuracy < 50){
            level = "Weak";
        }

        analysis.push({
            topic,
            accuracy: accuracy.toFixed(2),
            level
        });
    }

    return analysis;
}