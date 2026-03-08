export function analyzeResults(results){

    let topics = {}

    results.forEach((r)=>{

        if(!topics[r.topic]){
            topics[r.topic] = {correct:0,total:0,time:0}
        }

        topics[r.topic].correct += r.correct
        topics[r.topic].total += r.correct + r.wrong
        topics[r.topic].time += r.timeTaken

    })

    let analysis = []

    for(let topic in topics){

        let accuracy = (topics[topic].correct / topics[topic].total) * 100

        let level = "Average"

        if(accuracy > 75){
            level = "Strong"
        }

        if(accuracy < 50){
            level = "Weak"
        }

        analysis.push({
            topic,
            accuracy: accuracy.toFixed(1),
            level
        })

    }

    return analysis
}
export function generateRecommendation(analysis){

let suggestions = []

analysis.forEach((item)=>{

if(item.level === "Weak"){
suggestions.push(`Focus more on ${item.topic}`)
}

if(item.level === "Average"){
suggestions.push(`Practice more problems in ${item.topic}`)
}

})

return suggestions

}