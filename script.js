function showExplanation(stage) {
    const explanations = {
        plan: "Plan: Define requirements and goals before starting development.",
        code: "Code: Write and manage application source code in a version control system.",
        build: "Build: Compile code and prepare deployable artifacts.",
        test: "Test: Run automated tests to ensure code quality and catch bugs.",
        release: "Release: Prepare and approve the application for deployment.",
        deploy: "Deploy: Release the application to production or staging environments.",
        monitor: "Monitor: Track application performance, usage, and errors in real time."
    };
    document.getElementById('explanation').textContent = explanations[stage];
}
