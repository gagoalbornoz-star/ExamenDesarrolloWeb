<?php

namespace App\Services;

class InstitucionService
{
    public function obtenerDatosCompletos(): array
    {
        return [
            'inicio' => [
                'nombre' => 'Instituto Tecnológico Superior Horizonte',
                'eslogan' => 'Formando profesionales innovadores para el futuro digital',
                'descripcion' => 'Somos una institución de educación superior comprometida con la excelencia académica, la investigación aplicada y la vinculación con la sociedad.',
                'imagen_principal' => 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80'
            ],
            'institucional' => [
                'mision' => 'Formar tecnólogos y profesionales íntegros, con sólidos conocimientos científicos y humanísticos, capaces de resolver problemas del entorno productivo.',
                'vision' => 'Ser reconocidos al 2030 como un referente nacional en educación tecnológica, innovación y transferencia de conocimiento.',
                'historia' => 'Fundada en 2005, nuestra institución nació con el propósito de acercar la educación técnica de calidad a la comunidad, evolucionando constantemente con laboratorios de vanguardia.'
            ],
            'carreras' => [
                [
                    'id' => 1,
                    'titulo' => 'Desarrollo de Software',
                    'duracion' => '4 Semestres',
                    'descripcion' => 'Diseño, programación y despliegue de aplicaciones web, móviles y sistemas empresariales.',
                    'imagen' => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80'
                ],
                [
                    'id' => 2,
                    'titulo' => 'Ciberseguridad y Redes',
                    'duracion' => '4 Semestres',
                    'descripcion' => 'Protección de infraestructuras críticas, auditoría informática y administración de servidores.',
                    'imagen' => 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80'
                ],
                [
                    'id' => 3,
                    'titulo' => 'Diseño Multimedia y Web',
                    'duracion' => '4 Semestres',
                    'descripcion' => 'Creación de experiencias digitales, interfaces de usuario (UI/UX) y producción audiovisual.',
                    'imagen' => 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80'
                ]
            ],
            'galeria' => [
                [
                    'id' => 1,
                    'titulo' => 'Campus Principal',
                    'url' => 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80'
                ],
                [
                    'id' => 2,
                    'titulo' => 'Laboratorios de Cómputo',
                    'url' => 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80'
                ],
                [
                    'id' => 3,
                    'titulo' => 'Biblioteca Digital',
                    'url' => 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80'
                ],
                [
                    'id' => 4,
                    'titulo' => 'Áreas Verdes',
                    'url' => 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80'
                ]
            ],
            'contacto' => [
                'direccion' => 'Av. Principal N45-120 y Calle Secundaria, Campus Universitario',
                'correo' => 'admisiones@institutohorizonte.edu.ec',
                'telefono' => '+593 2 245-6789 / +593 99 123 4567',
                'horario' => 'Lunes a Viernes de 08:00 a 18:00'
            ]
        ];
    }
}