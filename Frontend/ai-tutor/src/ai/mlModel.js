import * as tf from "@tensorflow/tfjs";

export async function trainModel(data){

    if(!data || data.length === 0){
        console.log("No training data available");
        return null;
    }

    /* Prepare input features */
    const inputData = data.map(d => [
        Number(d.correct || 0),
        Number(d.wrong || 0),
        Number(d.timeTaken || 0)
    ]);

    /* Prepare labels (student understanding score) */
    const outputData = data.map(d => {
        const correct = Number(d.correct || 0);
        const wrong = Number(d.wrong || 0);
        const total = correct + wrong || 1;
        return [correct / total];
    });

    console.log("Training Inputs:", inputData);
    console.log("Training Outputs:", outputData);

    /* Create tensors with explicit shape */
    const xs = tf.tensor2d(inputData, [inputData.length, 3]);
    const ys = tf.tensor2d(outputData, [outputData.length, 1]);

    /* Build model */
    const model = tf.sequential();

    model.add(tf.layers.dense({
        units: 8,
        inputShape: [3],
        activation: "relu"
    }));

    model.add(tf.layers.dense({
        units: 4,
        activation: "relu"
    }));

    model.add(tf.layers.dense({
        units: 1,
        activation: "sigmoid"
    }));

    model.compile({
        optimizer: tf.train.adam(0.01),
        loss: "meanSquaredError"
    });

    console.log("Training AI Model...");

    await model.fit(xs, ys, {
        epochs: 50,
        shuffle: true
    });

    console.log("Model Training Complete");

    return model;
}


/* Reinforcement Reward System */

export function rewardSystem(result){

    let reward = 0;

    const correct = Number(result.correct || 0);
    const wrong = Number(result.wrong || 0);
    const timeTaken = Number(result.timeTaken || 0);

    if(correct > wrong){
        reward += 10;
    }

    if(timeTaken > 0 && timeTaken < 30){
        reward += 5;
    }

    if(wrong > correct){
        reward -= 5;
    }

    return reward;
}