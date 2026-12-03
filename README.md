# Japanese Call Analytics

**[Open the live demo](https://jieyaz.github.io/japan-call-analytics-demo/)**

Japanese Call Analytics is a research prototype that turns Japanese sales-call recordings and call metadata into agent-level performance predictions. I designed and implemented the web application and analysis pipeline.

## Try the demo

- **Run sample analysis** to see a simulated job progress from a sample package to agent-level results.
- **View sample results** to compare example model outputs and revisit a completed task.
- **Research** explains how the training dataset was built from segment-, speaker- and conversation-level features, and how the binary classification models were trained and evaluated.

The interactive demo runs in the browser with synthetic data. It requires no uploads.

<details>
<summary>Watch the UI walkthroughs</summary>

**Upload and progress**

![Sample package and simulated analysis progress](assets/upload-analysis.gif)

**Results and history**

![Synthetic results dashboard and completed task history](assets/results-dashboard.gif)

</details>

## Research result

In the offline evaluation, Logistic Regression achieved a best observed mean accuracy of **80.3% at the agent level**, at a sample size of 190 call records per agent across 10 repeated sampling runs. The research page shows the full model comparison and its evaluation context.

[View the evaluation chart](https://jieyaz.github.io/japan-call-analytics-demo/#research)

## Source code and data

Western Sydney University and DLOSS jointly own the project’s intellectual property. The [full project repository](https://github.com/JieyaZ/japan-call-analytics) is private. For questions about the project, its implementation or source-code access, please contact [JieyaZ](https://github.com/JieyaZ).

The original research database, including raw call records and recordings, is confidential and cannot be shared.
