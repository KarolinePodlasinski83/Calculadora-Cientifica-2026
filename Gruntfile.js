module.exports = function (grunt) {

    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        less: {
            development: {
                files: { 'dev/styles/main.css': 'src/styles/main.less' }
            },
            production: {
                options: { compress: true },
                files: { 'dist/styles/main.min.css': 'src/styles/main.less' }
            }
        },

        /* ATUALIZADO: Copia imagens para dev e dist */
        copy: {
            dev: {
                expand: true,
                cwd: 'src/images',
                src: ['**/*'],
                dest: 'dev/images'
            },
            dist: {
                expand: true,
                cwd: 'src/images',
                src: ['**/*'],
                dest: 'dist/images'
            },
            scripts_dev: {
                expand: true,
                cwd: 'src/scripts',
                src: ['**/*.js'],
                dest: 'dev/scripts'
            }
        },

        replace: {
            dev: {
                options: {
                    patterns: [
                        { match: /@@ENDERECO_DO_CSS/g, replacement: './styles/main.css' },
                        { match: /@@ENDERECO_DO_JS/g, replacement: './scripts/main.js' }
                    ]
                },
                files: [{ expand: true, flatten: true, src: ['src/index.html'], dest: 'dev/' }]
            },
            dist: {
                options: {
                    patterns: [
                        { match: /@@ENDERECO_DO_CSS/g, replacement: './styles/main.min.css' },
                        { match: /@@ENDERECO_DO_JS/g, replacement: './scripts/main.min.js' }
                    ]
                },
                files: [{ expand: true, flatten: true, src: ['src/index.html'], dest: 'dist/' }]
            }
        },

        uglify: {
            dist: {
                files: { 'dist/scripts/main.min.js': 'src/scripts/main.js' }
            }
        },

        htmlmin: {
            dist: {
                options: { removeComments: true, collapseWhitespace: true },
                files: [{ expand: true, cwd: 'dist', src: ['index.html'], dest: 'dist' }]
            }
        },

        watch: {
            less: { files: ['src/styles/**/*.less'], tasks: ['less:development'] },
            html: { files: ['src/index.html'], tasks: ['replace:dev'] },
            scripts: { files: ['src/scripts/**/*.js'], tasks: ['copy:scripts_dev'] },
            images: { files: ['src/images/**/*'], tasks: ['copy:dev'] }
        }
    });

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-replace');
    grunt.loadNpmTasks('grunt-contrib-copy');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-htmlmin');
    grunt.loadNpmTasks('grunt-contrib-watch');

    // Registre as tarefas incluindo a cópia de imagens
    grunt.registerTask('default', ['less:development', 'replace:dev', 'copy:dev', 'copy:scripts_dev', 'watch']);
    grunt.registerTask('build', ['less:production', 'replace:dist', 'copy:dist', 'uglify:dist', 'htmlmin:dist']);
};