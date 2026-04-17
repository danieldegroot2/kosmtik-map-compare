class Plugin {
    constructor(config) {
        config.addJS('/node_modules/kosmtik-map-compare/front.js');
        config.addCSS('/node_modules/kosmtik-map-compare/front.css');
        config.on('project:tofront', this.patchConfig);
    }

    patchConfig(e) {
        e.options.compareUrl = e.project.mml.compareUrl || this.userConfig.compareUrl || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
    }
}

exports = module.exports = { Plugin };
