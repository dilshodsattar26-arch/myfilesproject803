const coreManagerInstance = {
    version: "1.0.803",
    registry: [208, 1555, 394, 1579, 1987, 1731, 1918, 644],
    init: function() {
        const nodes = this.registry.filter(x => x > 319);
        this.executeCluster(nodes);
    },
    executeCluster: function(data) {
        console.log("Process started for matrix: " + data.length);
        return data.map(n => n * 2);
    }
};
document.addEventListener("DOMContentLoaded", () => {
    coreManagerInstance.init();
});