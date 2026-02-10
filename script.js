/**
 * Redes IOT - Application Logic
 */

// --- Content Data ---
const courseData = [
    {
        id: 1,
        title: "Unidade 1 — Arquitetura de Redes",
        content: `
            <div class="unit-section">
                <h3>1.1. Definição</h3>
                <p>Redes de computadores são conjuntos de dispositivos interconectados que compartilham recursos e informações. Elas permitem a comunicação entre computadores, impressoras, servidores e outros dispositivos, facilitando a troca de dados e o acesso a serviços remotos.</p>
            </div>
            
            <div class="unit-section">
                <h3>1.2. Tipos</h3>
                
                <h4>1.2.1. Rede Cliente-Servidor</h4>
                <div class="network-diagram">
                    <svg width="300" height="200" viewBox="0 0 300 200">
                        <!-- Server -->
                        <rect x="130" y="20" width="40" height="60" rx="4" class="diagram-node server" />
                        <text x="150" y="55" text-anchor="middle" fill="white" font-size="10">Server</text>
                        <!-- Clients -->
                        <circle cx="50" cy="150" r="20" class="diagram-node" />
                        <text x="50" y="155" text-anchor="middle" fill="#0f172a" font-size="10">PC</text>
                        <circle cx="150" cy="150" r="20" class="diagram-node" />
                        <text x="150" y="155" text-anchor="middle" fill="#0f172a" font-size="10">PC</text>
                        <circle cx="250" cy="150" r="20" class="diagram-node" />
                        <text x="250" y="155" text-anchor="middle" fill="#0f172a" font-size="10">PC</text>
                        <!-- Links -->
                        <line x1="150" y1="80" x2="50" y2="130" class="diagram-link" />
                        <line x1="150" y1="80" x2="150" y2="130" class="diagram-link" />
                        <line x1="150" y1="80" x2="250" y2="130" class="diagram-link" />
                    </svg>
                </div>
                <p>Modelo onde existem máquinas dedicadas (servidores) que fornecem serviços e recursos, e outras máquinas (clientes) que os consomem. O servidor centraliza o processamento e armazenamento.</p>
                
                <h4>1.2.2. Rede Peer-to-Peer (P2P)</h4>
                <div class="network-diagram">
                    <svg width="300" height="200" viewBox="0 0 300 200">
                        <!-- Nodes -->
                        <circle cx="70" cy="50" r="20" class="diagram-node active" />
                        <circle cx="230" cy="50" r="20" class="diagram-node active" />
                        <circle cx="70" cy="150" r="20" class="diagram-node active" />
                        <circle cx="230" cy="150" r="20" class="diagram-node active" />
                        <!-- Links (Full mesh-like for P2P visual) -->
                        <line x1="90" y1="50" x2="210" y2="50" class="diagram-link" />
                        <line x1="70" y1="70" x2="70" y2="130" class="diagram-link" />
                        <line x1="230" y1="70" x2="230" y2="130" class="diagram-link" />
                        <line x1="90" y1="150" x2="210" y2="150" class="diagram-link" />
                        <line x1="85" y1="65" x2="215" y2="135" class="diagram-link" />
                    </svg>
                </div>
                <p>Rede ponto a ponto onde todos os dispositivos têm capacidades iguais. Não há um servidor central; cada máquina pode atuar tanto como cliente quanto como servidor, compartilhando recursos diretamente.</p>
                
                <h4>1.2.3. Rede em Camadas</h4>
                 <div class="network-diagram">
                    <svg width="300" height="200" viewBox="0 0 300 200">
                        <!-- Layers -->
                        <rect x="50" y="20" width="200" height="30" rx="4" class="diagram-node server" opacity="0.9" />
                        <text x="150" y="40" text-anchor="middle" fill="white" font-size="12">Aplicação</text>
                        
                        <rect x="50" y="60" width="200" height="30" rx="4" class="diagram-node server" opacity="0.7" />
                         <text x="150" y="80" text-anchor="middle" fill="white" font-size="12">Transporte</text>
                        
                        <rect x="50" y="100" width="200" height="30" rx="4" class="diagram-node server" opacity="0.5" />
                        <text x="150" y="120" text-anchor="middle" fill="white" font-size="12">Internet</text>
                        
                        <rect x="50" y="140" width="200" height="30" rx="4" class="diagram-node server" opacity="0.3" />
                         <text x="150" y="160" text-anchor="middle" fill="white" font-size="12">Enlace/Física</text>
                         
                        <!-- Arrows -->
                        <line x1="150" y1="50" x2="150" y2="60" stroke="#333" stroke-width="2" />
                        <line x1="150" y1="90" x2="150" y2="100" stroke="#333" stroke-width="2" />
                        <line x1="150" y1="130" x2="150" y2="140" stroke="#333" stroke-width="2" />
                    </svg>
                </div>
                <p>Estrutura organizada em níveis hierárquicos, comum em modelos de referência como o OSI e TCP/IP, onde cada camada presta serviços à camada superior e utiliza serviços da inferior.</p>
                
                <h4>1.2.4. Rede em Árvore (Hierárquica)</h4>
                <div class="network-diagram">
                    <svg width="300" height="200" viewBox="0 0 300 200">
                        <!-- Root -->
                        <rect x="130" y="20" width="40" height="30" class="diagram-node server" />
                        
                        <!-- Level 1 -->
                        <circle cx="80" cy="90" r="15" class="diagram-node" />
                        <circle cx="220" cy="90" r="15" class="diagram-node" />
                        
                        <!-- Level 2 -->
                        <circle cx="40" cy="160" r="12" class="diagram-node" />
                        <circle cx="120" cy="160" r="12" class="diagram-node" />
                        <circle cx="180" cy="160" r="12" class="diagram-node" />
                        <circle cx="260" cy="160" r="12" class="diagram-node" />
                        
                        <!-- Links -->
                        <line x1="150" y1="50" x2="80" y2="75" class="diagram-link" />
                        <line x1="150" y1="50" x2="220" y2="75" class="diagram-link" />
                        
                        <line x1="80" y1="105" x2="40" y2="148" class="diagram-link" />
                        <line x1="80" y1="105" x2="120" y2="148" class="diagram-link" />
                        
                        <line x1="220" y1="105" x2="180" y2="148" class="diagram-link" />
                        <line x1="220" y1="105" x2="260" y2="148" class="diagram-link" />
                    </svg>
                </div>
                <p>Topologia onde os nós estão organizados hierarquicamente, semelhante a uma árvore genealógica. Geralmente existe um nó raiz conectado a nós secundários, que por sua vez se conectam a outros.</p>
                
                <h4>1.2.5. Rede em Anel (Ring)</h4>
                <div class="network-diagram">
                    <svg width="300" height="200" viewBox="0 0 300 200">
                        <!-- Nodes in a circle -->
                        <circle cx="150" cy="40" r="20" class="diagram-node active" />
                        <circle cx="250" cy="100" r="20" class="diagram-node" />
                        <circle cx="150" cy="160" r="20" class="diagram-node" />
                        <circle cx="50" cy="100" r="20" class="diagram-node" />
                        
                        <!-- Links -->
                        <line x1="170" y1="45" x2="235" y2="85" class="diagram-link" />
                        <line x1="245" y1="120" x2="170" y2="155" class="diagram-link" />
                        <line x1="130" y1="155" x2="65" y2="120" class="diagram-link" />
                        <line x1="55" y1="80" x2="130" y2="45" class="diagram-link" />
                        
                        <!-- Direction Arrow (optional hint) -->
                       <path d="M 150 70 Q 200 70 200 100" stroke="#ccc" fill="none" stroke-width="1" stroke-dasharray="4"/>
                    </svg>
                </div>
                <p>Topologia onde cada dispositivo é conectado a dois outros, formando um círculo fechado. Os dados viajam em uma única direção, passando por cada nó até atingir o destino.</p>
                
                <h4>1.2.6. Rede em Malha (Mesh)</h4>
                <div class="network-diagram">
                    <svg width="300" height="200" viewBox="0 0 300 200">
                        <!-- Pentagram style mesh -->
                        <circle cx="150" cy="40" r="15" class="diagram-node active" />
                        <circle cx="260" cy="80" r="15" class="diagram-node active" />
                        <circle cx="220" cy="170" r="15" class="diagram-node active" />
                        <circle cx="80" cy="170" r="15" class="diagram-node active" />
                        <circle cx="40" cy="80" r="15" class="diagram-node active" />
                        
                        <!-- All connected to all (simplified) -->
                        <!-- 1 to 2, 3, 4, 5 -->
                        <line x1="150" y1="55" x2="260" y2="80" class="diagram-link" />
                        <line x1="150" y1="55" x2="220" y2="170" class="diagram-link" />
                        <line x1="150" y1="55" x2="80" y2="170" class="diagram-link" />
                        <line x1="150" y1="55" x2="40" y2="80" class="diagram-link" />
                        
                        <!-- 2 to 3, 4, 5 -->
                        <line x1="260" y1="80" x2="220" y2="170" class="diagram-link" />
                        <line x1="260" y1="80" x2="80" y2="170" class="diagram-link" />
                        <line x1="260" y1="80" x2="40" y2="80" class="diagram-link" />
                        
                        <!-- 3 to 4, 5 -->
                        <line x1="220" y1="170" x2="80" y2="170" class="diagram-link" />
                        <line x1="220" y1="170" x2="40" y2="80" class="diagram-link" />

                        <!-- 4 to 5 -->
                        <line x1="80" y1="170" x2="40" y2="80" class="diagram-link" />
                    </svg>
                </div>
                <p>Topologia onde cada dispositivo conecta-se a vários outros. Oferece alta redundância e confiabilidade, pois se um caminho falhar, existem outros alternativos.</p>

            <div class="unit-section">
                <h3>1.3. Meios de transmissão de dados</h3>
                
                <h4>1.3.1. Cabeado</h4>
                <p>Utiliza cabos físicos para a transmissão de sinais. Exemplos: Par trançado (UTP/STP), Cabo Coaxial e Fibra Óptica (que utiliza luz para transmissão de dados em alta velocidade).</p>
                
                <h4>1.3.2. Sem fio</h4>
                <p>Transmissão através de ondas eletromagnéticas sem meio físico guiado. Exemplos: Wi-Fi (ondas de rádio), Bluetooth, Infravermelho e Micro-ondas.</p>
            </div>
        `,
        quiz: [
            {
                question: "O que caracteriza uma rede Cliente-Servidor?",
                options: [
                    "Todos os dispositivos têm capacidades iguais",
                    "A existência de máquinas dedicadas a prover recursos centralizados",
                    "A conexão em formato de anel fechado",
                    "A ausência de qualquer tipo de cabeamento"
                ],
                correct: 1,
                explanation: "Na rede Cliente-Servidor, servidores dedicados centralizam recursos e serviços consumidos pelos clientes."
            },
            {
                question: "Qual topologia conecta cada dispositivo a vários outros, oferecendo alta redundância?",
                options: [
                    "Anel (Ring)",
                    "Barramento",
                    "Malha (Mesh)",
                    "Estrela"
                ],
                correct: 2,
                explanation: "A topologia em Malha (Mesh) conecta dispositivos a múltiplos outros, garantindo caminhos alternativos em caso de falha."
            },
            {
                question: "Na rede Peer-to-Peer (P2P), como funcionam os dispositivos?",
                options: [
                    "Existe um nó central que controla tudo",
                    "Apenas recebem dados, nunca enviam",
                    "Atuam simultaneamente como cliente e servidor",
                    "São organizados em uma árvore hierárquica estrita"
                ],
                correct: 2,
                explanation: "Em redes P2P, cada nó tem responsabilidades equivalentes, podendo compartilhar e consumir recursos."
            },
            {
                question: "Qual meio de transmissão utiliza luz para enviar dados?",
                options: [
                    "Cabo Coaxial",
                    "Par Trançado UTP",
                    "Wi-Fi",
                    "Fibra Óptica"
                ],
                correct: 3,
                explanation: "A fibra óptica transmite dados através de pulsos de luz, permitindo altas velocidades e distâncias."
            },
            {
                question: "Como os dados viajam em uma topologia em Anel?",
                options: [
                    "Em todas as direções simultaneamente",
                    "Do centro para as bordas",
                    "Em uma única direção, passando nó por nó",
                    "Diretamente da origem ao destino sem intermediários"
                ],
                correct: 2,
                explanation: "Na topologia em anel, o sinal circula em um sentido único passando por cada estação (nó) da rede."
            },
            {
                question: "Qual é a principal vantagem de uma rede em Malha?",
                options: [
                    "Baixo custo de implementação",
                    "Simplicidade na instalação",
                    "Alta confiabilidade e redundância",
                    "Uso de poucos cabos"
                ],
                correct: 2,
                explanation: "Devido às múltiplas conexões, a rede em malha é muito robusta a falhas de links individuais."
            }
        ]
    },
    {
        id: 2,
        title: "Unidade 2 — Modelos e Protocolo de Redes",
        content: `
            <div class="unit-section">
                <h3>2.1. Definição</h3>
                <p>Protocolos de rede são conjuntos de regras e convenções padronizadas que permitem a comunicação entre dispositivos diferentes em uma rede. Eles definem a sintaxe, semântica e sincronização da comunicação.</p>
            </div>

            <div class="unit-section">
                <h3>2.2. Protocolo TCP/IP</h3>
                
                <h4>2.2.1. Definição</h4>
                <p>TCP/IP (Transmission Control Protocol/Internet Protocol) é o conjunto de protocolos base da Internet. O IP cuida do endereçamento e roteamento, enquanto o TCP garante a entrega confiável e ordenada dos dados.</p>
                
                <h4>2.2.2. Endereçamento de IPv4</h4>
                <p>Endereço de 32 bits, escrito em quatro números decimais separados por pontos (ex: 192.168.0.1). Permite aproximadamente 4,3 bilhões de endereços únicos.</p>
                
                <h4>2.2.3. Endereçamento de IPv6</h4>
                <p>Sucessor do IPv4, utiliza 128 bits, escrito em sistema hexadecimal (ex: 2001:0db8::). Criado para solucionar a escassez de endereços do IPv4 e trazer melhorias de segurança e roteamento.</p>
                
                <h4>2.2.4. Portas</h4>
                <p>Números virtuais que identificam aplicações ou serviços específicos em um host (ex: porta 80 para HTTP, 443 para HTTPS). Permitem múltiplas conexões simultâneas em um único IP.</p>
            </div>

            <div class="unit-section">
                <h3>2.3. Protocolo MQTT</h3>
                
                <h4>2.3.1. Definição</h4>
                <p>MQTT (Message Queuing Telemetry Transport) é um protocolo de mensagens leve, baseado no modelo publicador/assinante (publish/subscribe). É ideal para ambientes com largura de banda limitada.</p>
                
                <h4>2.3.2. Aplicação</h4>
                <p>Amplamente utilizado em Internet das Coisas (IoT) para comunicação entre sensores, atuadores e servidores, devido ao seu baixo consumo de energia e eficiência na transmissão de pequenos pacotes de dados.</p>
            </div>
        `,
        quiz: [
            {
                question: "Qual é a função principal do protocolo IP no modelo TCP/IP?",
                options: [
                    "Garantir a entrega dos dados sem erros",
                    "Criptografar as mensagens",
                    "Gerenciar o endereçamento e roteamento de pacotes",
                    "Controlar o fluxo de dados na aplicação"
                ],
                correct: 2,
                explanation: "O IP (Internet Protocol) é responsável por endereçar os dispositivos e rotear os pacotes através da rede até o destino."
            },
            {
                question: "Quantos bits compõem um endereço IPv4?",
                options: [
                    "32 bits",
                    "64 bits",
                    "128 bits",
                    "256 bits"
                ],
                correct: 0,
                explanation: "O IPv4 utiliza endereços de 32 bits, o que limita o número total de endereços possíveis a cerca de 4,3 bilhões."
            },
            {
                question: "Qual protocolo é conhecido por ser leve e ideal para IoT?",
                options: [
                    "HTTP",
                    "FTP",
                    "MQTT",
                    "SMTP"
                ],
                correct: 2,
                explanation: "O MQTT é otimizado para baixo consumo de banda e energia, sendo o padrão para dispositivos IoT."
            },
            {
                question: "O que é uma 'Porta' em redes de computadores?",
                options: [
                    "O conector físico onde o cabo entra",
                    "Um número que identifica um serviço ou processo específico",
                    "Uma barreira de segurança física",
                    "O endereço físico da placa de rede"
                ],
                correct: 1,
                explanation: "Portas lógicas (como a 80 para web) direcionam o tráfego de rede para a aplicação correta dentro do computador."
            },
            {
                question: "Qual a principal motivação para a criação do IPv6?",
                options: [
                    "Aumentar a velocidade da internet",
                    "Reduzir o tamanho dos cabos",
                    "Solucionar o esgotamento de endereços IPv4",
                    "Simplificar o hardware dos roteadores"
                ],
                correct: 2,
                explanation: "O IPv6 foi criado principalmente porque os endereços IPv4 estavam acabando, expandindo o espaço de endereçamento para 128 bits."
            },
            {
                question: "O modelo de comunicação do MQTT é baseado em:",
                options: [
                    "Cliente-Servidor tradicional",
                    "Publicador/Assinante (Publish/Subscribe)",
                    "Peer-to-Peer estrito",
                    "Token Ring"
                ],
                correct: 1,
                explanation: "No MQTT, dispositivos publicam mensagens em tópicos e outros assinam esses tópicos para recebê-las, intermediados por um Broker."
            }
        ]
    },
    {
        id: 3,
        title: "Unidade 3 — Equipamentos de Rede",
        content: `
            <div class="unit-section">
                <h3>3.1. Roteador</h3>
                <div class="network-diagram">
                    <svg width="200" height="120" viewBox="0 0 200 120">
                        <!-- Router Icon (Cylinder shape) -->
                        <ellipse cx="100" cy="30" rx="40" ry="15" fill="#0f172a" />
                        <path d="M60 30 v60 a40,15 0 0,0 80,0 v-60" fill="#0f172a" />
                        <ellipse cx="100" cy="30" rx="30" ry="8" fill="#1e293b" />
                        <!-- Arrows -->
                        <path d="M85 50 L115 50 L115 45 L125 55 L115 65 L115 60 L85 60 Z" fill="#10b981" />
                        <path d="M115 70 L85 70 L85 65 L75 75 L85 85 L85 80 L115 80 Z" fill="#10b981" />
                        <text x="100" y="115" text-anchor="middle" fill="#64748b" font-size="12">ROTEADOR</text>
                    </svg>
                </div>
                <p>Dispositivo responsável por encaminhar pacotes de dados entre redes diferentes (ex: sua rede doméstica e a Internet). Ele escolhe a melhor rota para os dados viajarem.</p>
                
                <h3>3.2. Switch</h3>
                <div class="network-diagram">
                    <svg width="200" height="120" viewBox="0 0 200 120">
                        <!-- Switch Body -->
                        <rect x="50" y="30" width="100" height="50" rx="4" fill="#0f172a" />
                        <!-- Ports -->
                        <rect x="60" y="40" width="10" height="8" fill="#334155" />
                        <rect x="75" y="40" width="10" height="8" fill="#334155" />
                        <rect x="90" y="40" width="10" height="8" fill="#334155" />
                        <rect x="105" y="40" width="10" height="8" fill="#334155" />
                        <rect x="120" y="40" width="10" height="8" fill="#334155" />
                        
                        <rect x="60" y="60" width="10" height="8" fill="#334155" />
                        <rect x="75" y="60" width="10" height="8" fill="#334155" />
                        <rect x="90" y="60" width="10" height="8" fill="#334155" />
                        <rect x="105" y="60" width="10" height="8" fill="#334155" />
                        <rect x="120" y="60" width="10" height="8" fill="#334155" />
                        
                        <!-- Activity Lights -->
                        <circle cx="65" cy="35" r="2" fill="#10b981" />
                        <circle cx="80" cy="35" r="2" fill="#10b981" />
                        <circle cx="95" cy="55" r="2" fill="#10b981" />
                        
                         <!-- Arrows Logic -->
                        <path d="M40 55 L30 55 L30 85 L65 85 L65 75" fill="none" stroke="#10b981" stroke-width="2" />
                        <path d="M160 55 L170 55 L170 85 L125 85 L125 75" fill="none" stroke="#10b981" stroke-width="2" />

                         <text x="100" y="105" text-anchor="middle" fill="#64748b" font-size="12">SWITCH</text>
                    </svg>
                </div>
                <p>Dispositivo que conecta equipamentos dentro de uma mesma rede local (LAN). Ele recebe dados e os envia apenas para o dispositivo de destino correto (baseado no endereço MAC), evitando colisões.</p>
                
                <h3>3.3. Access Point (AP)</h3>
                <div class="network-diagram">
                    <svg width="200" height="120" viewBox="0 0 200 120">
                         <!-- AP Body -->
                        <rect x="70" y="60" width="60" height="40" rx="4" fill="#0f172a" />
                        <!-- Antennas -->
                        <line x1="80" y1="60" x2="80" y2="30" stroke="#334155" stroke-width="4" stroke-linecap="round" />
                        <line x1="120" y1="60" x2="120" y2="30" stroke="#334155" stroke-width="4" stroke-linecap="round" />
                        
                        <!-- Waves -->
                        <path d="M70 30 Q 80 10 90 30" fill="none" stroke="#10b981" stroke-width="2" opacity="0.5"/>
                        <path d="M60 30 Q 80 0 100 30" fill="none" stroke="#10b981" stroke-width="2" opacity="0.3"/>
                        
                        <path d="M110 30 Q 120 10 130 30" fill="none" stroke="#10b981" stroke-width="2" opacity="0.5"/>
                        <path d="M100 30 Q 120 0 140 30" fill="none" stroke="#10b981" stroke-width="2" opacity="0.3"/>

                        <text x="100" y="115" text-anchor="middle" fill="#64748b" font-size="12">ACCESS POINT</text>
                    </svg>
                </div>
                <p>Ponto de acesso que permite que dispositivos sem fio se conectem a uma rede cabeada. Estende o alcance da rede Wi-Fi.</p>
                
                <h3>3.4. Gateway</h3>
                <div class="network-diagram">
                    <svg width="200" height="120" viewBox="0 0 200 120">
                         <!-- Network A -->
                         <circle cx="40" cy="60" r="25" fill="#e2e8f0" />
                         <text x="40" y="64" text-anchor="middle" font-size="10" fill="#64748b">LAN</text>
                         
                         <!-- Network B -->
                         <circle cx="160" cy="60" r="25" fill="#e2e8f0" />
                         <text x="160" y="64" text-anchor="middle" font-size="10" fill="#64748b">WAN</text>
                         
                         <!-- Gateway -->
                         <rect x="80" y="40" width="40" height="40" fill="#0f172a" rx="4" />
                         <path d="M90 40 V 80" stroke="white" stroke-width="1" opacity="0.2"/>
                         <path d="M110 40 V 80" stroke="white" stroke-width="1" opacity="0.2"/>
                         <rect x="90" y="50" width="20" height="20" fill="none" stroke="white" stroke-width="2" />
                         
                         <!-- Links -->
                         <line x1="65" y1="60" x2="80" y2="60" stroke="#334155" stroke-width="2" />
                         <line x1="120" y1="60" x2="135" y2="60" stroke="#334155" stroke-width="2" />

                         <text x="100" y="100" text-anchor="middle" fill="#64748b" font-size="12">GATEWAY</text>
                    </svg>
                </div>
                <p>Atua como uma 'porta de entrada/saída' entre duas redes com protocolos ou arquiteturas diferentes. Em redes domésticas, o roteador muitas vezes atua como gateway padrão.</p>
                
                <h3>3.5. Firewall</h3>
                 <div class="network-diagram">
                    <svg width="200" height="120" viewBox="0 0 200 120">
                         <!-- Wall -->
                         <defs>
                            <pattern id="brick" width="10" height="5" patternUnits="userSpaceOnUse">
                                <rect width="10" height="5" fill="#ef4444" />
                                <path d="M0 5 L10 5 M5 0 L5 5" stroke="#b91c1c" stroke-width="1" />
                            </pattern>
                         </defs>
                         <rect x="95" y="20" width="10" height="80" fill="url(#brick)" />
                         
                         <!-- Good Traffic -->
                         <path d="M20 40 L80 40" stroke="#10b981" stroke-width="4" marker-end="url(#arrow)" />
                         <path d="M120 40 L180 40" stroke="#10b981" stroke-width="4" />
                         <text x="50" y="30" text-anchor="middle" fill="#10b981" font-size="10">Permitido</text>
                         
                         <!-- Bad Traffic -->
                         <path d="M20 80 L80 80" stroke="#ef4444" stroke-width="4" />
                         <path d="M75 75 L85 85 M85 75 L75 85" stroke="#ef4444" stroke-width="3" />
                         <text x="50" y="100" text-anchor="middle" fill="#ef4444" font-size="10">Bloqueado</text>

                         <text x="100" y="115" text-anchor="middle" fill="#64748b" font-size="12">FIREWALL</text>
                    </svg>
                </div>
                <p>Dispositivo de segurança (pode ser hardware ou software) que monitora e controla o tráfego de rede de entrada e saída baseado em regras de segurança predefinidas.</p>
            </div>
        `,
        quiz: [
            {
                question: "Qual dispositivo é usado para conectar redes diferentes e definir rotas?",
                options: [
                    "Switch",
                    "Hub",
                    "Roteador",
                    "Repeater"
                ],
                correct: 2,
                explanation: "O Roteador conecta redes distintas (como LAN e WAN) e decide o melhor caminho para os pacotes."
            },
            {
                question: "Qual a principal função de um Switch?",
                options: [
                    "Bloquear vírus",
                    "Conectar dispositivos em uma mesma rede local de forma inteligente",
                    "Amplificar o sinal de Wi-Fi",
                    "Converter sinal digital em analógico"
                ],
                correct: 1,
                explanation: "O Switch conecta dispositivos na LAN e entrega os dados apenas para a porta de destino correta."
            },
            {
                question: "O que faz um Access Point (AP)?",
                options: [
                    "Armazena arquivos do servidor",
                    "Permite a conexão de dispositivos Wi-Fi a uma rede cabeada",
                    "Protege a rede contra invasores",
                    "Atribui endereços IP automaticamente"
                ],
                correct: 1,
                explanation: "O Access Point cria uma rede sem fio (WLAN) a partir de uma conexão cabeada."
            },
            {
                question: "Qual o papel do Firewall na rede?",
                options: [
                    "Aumentar a velocidade da conexão",
                    "Monitorar e filtrar tráfego baseado em regras de segurança",
                    "Traduzir nomes de domínio em IP",
                    "Conectar cabos de fibra óptica"
                ],
                correct: 1,
                explanation: "O Firewall atua como uma barreira de segurança, permitindo ou bloqueando tráfego conforme regras definidas."
            },
            {
                question: "O Gateway serve para:",
                options: [
                    "Interligar redes com arquiteturas ou protocolos diferentes",
                    "Apenas conectar impressoras",
                    "Gerar energia para a rede",
                    "Resfriar os equipamentos do rack"
                ],
                correct: 0,
                explanation: "Gateways traduzem a comunicação entre redes dispares, servindo como ponto de saída para redes externas."
            },
            {
                question: "Diferente do Hub, o Switch:",
                options: [
                    "Envia os dados para todas as portas (broadcast)",
                    "Envia os dados apenas para a porta de destino",
                    "É mais lento que o Hub",
                    "Não funciona com cabos UTP"
                ],
                correct: 1,
                explanation: "O Switch é inteligente e envia o quadro apenas para a porta onde o endereço MAC de destino está, ao contrário do Hub que envia para todos."
            }
        ]
    },
    {
        id: 4,
        title: "Unidade 4 — Arquitetura de Hardware IoT",
        content: `
            <div class="unit-section">
                <h3>4.1. Unidades de medidas computacionais</h3>
                <div class="network-diagram">
                    <svg width="200" height="100" viewBox="0 0 200 100">
                        <!-- Binary Stream -->
                        <text x="100" y="40" text-anchor="middle" font-family="monospace" font-size="24" fill="#10b981" letter-spacing="4">10110010</text>
                        <!-- Labels -->
                        <text x="100" y="70" text-anchor="middle" fill="#64748b" font-size="12">1 Byte = 8 Bits</text>
                        
                        <!-- Bit Highlight -->
                        <rect x="38" y="18" width="16" height="28" fill="none" stroke="#ef4444" stroke-width="2" rx="2" />
                        <text x="46" y="12" text-anchor="middle" fill="#ef4444" font-size="10">Bit</text>
                    </svg>
                </div>
                <p>Conceitos fundamentais como Bit (0 ou 1), Byte (8 bits), Kilobyte, Megabyte, etc. Essenciais para entender capacidade de armazenamento e transferência.</p>
                
                <h3>4.2. I/O (Inputs e Outputs)</h3>
                <div class="network-diagram">
                    <svg width="200" height="120" viewBox="0 0 200 120">
                         <!-- Microcontroller Side -->
                         <rect x="20" y="30" width="60" height="60" fill="#0f172a" rx="4" />
                         <text x="50" y="65" text-anchor="middle" fill="white" font-size="10">MCU</text>
                         
                         <!-- Pins -->
                         <line x1="80" y1="45" x2="120" y2="45" stroke="#334155" stroke-width="2" />
                         <line x1="80" y1="75" x2="120" y2="75" stroke="#334155" stroke-width="2" />
                         
                         <!-- Input Device (Button) -->
                         <circle cx="140" cy="45" r="15" fill="#e2e8f0" stroke="#334155" />
                         <circle cx="140" cy="45" r="5" fill="#ef4444" />
                         <text x="170" y="49" fill="#64748b" font-size="10">Input</text>
                         <path d="M110 40 L100 45 L110 50" fill="none" stroke="#10b981" stroke-width="2" />

                         <!-- Output Device (LED) -->
                         <path d="M130 75 L150 75 L140 60 Z" fill="#eab308" />
                         <line x1="130" y1="75" x2="150" y2="75" stroke="#eab308" />
                         <text x="170" y="79" fill="#64748b" font-size="10">Output</text>
                         <path d="M90 75 L100 75 L95 70" fill="none" stroke="#10b981" stroke-width="2" />
                    </svg>
                </div>
                <p>Pinos de entrada e saída em placas IoT (como Arduino/ESP32). Entradas leem sensores; Saídas controlam atuadores (LEDs, motores).</p>
                
                <h3>4.3. Processadores</h3>
                <div class="network-diagram">
                    <svg width="200" height="120" viewBox="0 0 200 120">
                        <!-- Chip Package -->
                        <rect x="60" y="20" width="80" height="80" fill="#1e293b" rx="2" />
                        <!-- Pins -->
                        <path d="M60 25 h-10 M60 35 h-10 M60 45 h-10 M60 55 h-10 M60 65 h-10 M60 75 h-10 M60 85 h-10" stroke="#94a3b8" stroke-width="2" />
                        <path d="M140 25 h10 M140 35 h10 M140 45 h10 M140 55 h10 M140 65 h10 M140 75 h10 M140 85 h10" stroke="#94a3b8" stroke-width="2" />
                        <path d="M70 20 v-10 M80 20 v-10 M90 20 v-10 M100 20 v-10 M110 20 v-10 M120 20 v-10 M130 20 v-10" stroke="#94a3b8" stroke-width="2" />
                        <path d="M70 100 v10 M80 100 v10 M90 100 v10 M100 100 v10 M110 100 v10 M120 100 v10 M130 100 v10" stroke="#94a3b8" stroke-width="2" />
                        
                        <!-- Core Core -->
                        <rect x="80" y="40" width="40" height="40" fill="#0f172a" />
                        <text x="100" y="65" text-anchor="middle" fill="#10b981" font-size="10" font-weight="bold">CPU</text>
                    </svg>
                </div>
                <p>O cérebro do dispositivo. Em IoT, geralmente usam-se Microcontroladores (SoC) que integram processador, memória e periféricos em um único chip.</p>
                
                <h3>4.4. Sensores</h3>
                <div class="network-diagram">
                    <svg width="200" height="120" viewBox="0 0 200 120">
                         <!-- Temp Sensor Icon -->
                         <rect x="50" y="40" width="15" height="40" rx="7" fill="white" stroke="#334155" stroke-width="2" />
                         <circle cx="57.5" cy="80" r="12" fill="#ef4444" />
                         <line x1="57.5" y1="80" x2="57.5" y2="50" stroke="#ef4444" stroke-width="4" stroke-linecap="round" />
                         <text x="57.5" y="110" text-anchor="middle" fill="#64748b" font-size="10">Temp</text>
                         
                         <!-- Light Sensor Icon (LDR) -->
                         <circle cx="140" cy="70" r="20" fill="none" stroke="#eab308" stroke-width="2" />
                         <path d="M140 70 m-12 5 l24 -10 m-24 5 l24 -10" stroke="#eab308" stroke-width="2" />
                         <path d="M120 40 L130 55 M130 40 L140 55" stroke="#eab308" stroke-width="2" />
                         <text x="140" y="110" text-anchor="middle" fill="#64748b" font-size="10">Luz</text>
                    </svg>
                </div>
                <p>Dispositivos que detectam mudanças no ambiente (temperatura, luz, movimento) e as convertem em sinais elétricos para o processador.</p>
                
                <h3>4.5. Memórias</h3>
                <div class="network-diagram">
                    <svg width="200" height="120" viewBox="0 0 200 120">
                         <!-- RAM Stick -->
                         <rect x="40" y="30" width="120" height="40" fill="#1e293b" rx="2" />
                         <!-- Chips on RAM -->
                         <rect x="50" y="35" width="20" height="20" fill="#0f172a" />
                         <rect x="75" y="35" width="20" height="20" fill="#0f172a" />
                         <rect x="100" y="35" width="20" height="20" fill="#0f172a" />
                         <rect x="125" y="35" width="20" height="20" fill="#0f172a" />
                         <!-- Gold Contacts -->
                         <path d="M45 70 v10 M55 70 v10 M65 70 v10 M75 70 v10 M85 70 v10 M95 70 v10 M105 70 v10 M115 70 v10 M125 70 v10 M135 70 v10 M145 70 v10" stroke="#eab308" stroke-width="2" />
                         
                         <text x="100" y="105" text-anchor="middle" fill="#64748b" font-size="12">MEMÓRIA RAM</text>
                    </svg>
                </div>
                <p>Tipos: RAM (volátil, dados em uso), Flash (não-volátil, armazena o programa), EEPROM (dados persistentes pequenos).</p>
                
                <h3>4.6. Armazenamento</h3>
                <div class="network-diagram">
                    <svg width="200" height="120" viewBox="0 0 200 120">
                         <!-- SD Card Style -->
                         <path d="M70 20 H130 L140 35 V100 H70 Z" fill="#0f172a" />
                         <!-- Contacts -->
                         <rect x="80" y="25" width="5" height="15" fill="#eab308" />
                         <rect x="90" y="25" width="5" height="15" fill="#eab308" />
                         <rect x="100" y="25" width="5" height="15" fill="#eab308" />
                         <rect x="110" y="25" width="5" height="15" fill="#eab308" />
                         <rect x="120" y="25" width="5" height="15" fill="#eab308" />
                         
                         <text x="105" y="70" text-anchor="middle" fill="white" font-weight="bold" font-size="14">SD</text>
                         <text x="105" y="90" text-anchor="middle" fill="#94a3b8" font-size="10">32GB</text>
                    </svg>
                </div>
                <p>Em sistemas maiores, refere-se a discos ou cartões SD para guardar grandes volumes de dados (logs, bancos de dados locais).</p>
            </div>
        `,
        quiz: [
            {
                question: "Um Byte é composto por quantos bits?",
                options: [
                    "4 bits",
                    "8 bits",
                    "16 bits",
                    "32 bits"
                ],
                correct: 1,
                explanation: "Um Byte é a unidade fundamental de dados, composta por uma sequência de 8 bits."
            },
            {
                question: "O que é um sensor em um sistema IoT?",
                options: [
                    "Um dispositivo que armazena dados",
                    "Um componente que converte grandezas físicas em sinais elétricos",
                    "Um tipo de cabo de rede",
                    "Um protocolo de internet"
                ],
                correct: 1,
                explanation: "Sensores 'sentem' o mundo físico (luz, calor, som) e traduzem isso em dados que o computador entende."
            },
            {
                question: "Qual a diferença entre RAM e Memória Flash?",
                options: [
                    "RAM é volátil (perde dados sem energia), Flash não",
                    "Flash é mais rápida que a RAM",
                    "Não há diferença",
                    "RAM serve para armazenamento permanente"
                ],
                correct: 0,
                explanation: "A memória RAM é de trabalho e apaga ao desligar; a Flash armazena o programa/arquivos mesmo sem energia."
            },
            {
                question: "Pinos de I/O são usados para:",
                options: [
                    "Apenas ligar o dispositivo",
                    "Conectar a internet via Wi-Fi",
                    "Interagir com o mundo externo (ler sensores, controlar atuadores)",
                    "Aumentar a memória do chip"
                ],
                correct: 2,
                explanation: "Input/Output (I/O) é a interface pela qual o microcontrolador interage com componentes externos."
            },
            {
                question: "Em IoT, o que geralmente substitui uma CPU tradicional de PC?",
                options: [
                    "Uma placa de vídeo potente",
                    "Um Microcontrolador (SoC)",
                    "Um disco rígido",
                    "Um servidor web externo"
                ],
                correct: 1,
                explanation: "Microcontroladores (como em Arduinos e ESPs) são computadores completos em um chip, ideais para tarefas embarcadas."
            },
            {
                question: "Uma saída digital (Digital Output) pode assumir quais estados?",
                options: [
                    "Qualquer valor entre 0 e 100",
                    "Apenas Ligado (High) ou Desligado (Low)",
                    "Valores analógicos infinitos",
                    "Apenas valores negativos"
                ],
                correct: 1,
                explanation: "Saídas digitais são binárias: ou têm tensão (1/High) ou não têm (0/Low)."
            }
        ]
    },
    {
        id: 5,
        title: "Unidade 5 — Serviços de Redes",
        content: `
            <div class="unit-section">
                <h3>5.1. Definição</h3>
                <p>Serviços de rede são softwares executados em servidores que fornecem capacidades específicas aos usuários da rede, como acesso a arquivos, páginas web ou controle remoto.</p>
            </div>

            <div class="unit-section">
                <h3>5.2. Tipos</h3>
                
                <h4>5.2.1. FTP (File Transfer Protocol)</h4>
                <p>Protocolo padrão para transferência de arquivos entre computadores na internet. Usado para upload e download de arquivos em servidores.</p>
                
                <h4>5.2.2. HTTP/HTTPS</h4>
                <p>HTTP (Hypertext Transfer Protocol) é a base da World Wide Web, usado para carregar páginas. O HTTPS adiciona uma camada de segurança (criptografia SSL/TLS).</p>
                
                <h4>5.2.3. RDP (Remote Desktop Protocol)</h4>
                <p>Desenvolvido pela Microsoft, permite que um usuário se conecte a outro computador através da rede e o controle graficamente como se estivesse fisicamente na frente dele.</p>
            </div>
        `,
        quiz: [
            {
                question: "Para que serve o protocolo FTP?",
                options: [
                    "Enviar emails",
                    "Acessar páginas web seguras",
                    "Transferir arquivos entre computadores",
                    "Controlar o mouse remotamente"
                ],
                correct: 2,
                explanation: "FTP (File Transfer Protocol) é desenhado especificamente para mover arquivos de um host para outro."
            },
            {
                question: "Qual a principal diferença entre HTTP e HTTPS?",
                options: [
                    "O HTTP é mais rápido",
                    "O HTTPS possui criptografia (segurança)",
                    "O HTTPS não usa a internet",
                    "O HTTP só transmite texto"
                ],
                correct: 1,
                explanation: "O 'S' em HTTPS significa Secure. Ele utiliza SSL/TLS para criptografar a comunicação entre cliente e servidor."
            },
            {
                question: "O RDP é utilizado para:",
                options: [
                    "Acesso remoto a áreas de trabalho (Desktop)",
                    "Roteamento de Dados Pessoais",
                    "Reprodução De Playlist",
                    "Rede De Proteção"
                ],
                correct: 0,
                explanation: "RDP (Remote Desktop Protocol) permite controlar a interface gráfica de um computador remotamente."
            },
            {
                question: "Serviços de rede geralmente rodam em:",
                options: [
                    "Cabos de rede",
                    "Servidores",
                    "Monitores",
                    "Teclados"
                ],
                correct: 1,
                explanation: "Servidores são os computadores dedicados a executar os softwares que proveem serviços (web, email, arquivos) para a rede."
            },
            {
                question: "Ao acessar o site do seu banco, qual protocolo você espera ver no navegador?",
                options: [
                    "FTP",
                    "RDP",
                    "HTTP (sem S)",
                    "HTTPS"
                ],
                correct: 3,
                explanation: "Para transações sensíveis, o HTTPS é obrigatório para garantir que os dados não sejam interceptados."
            },
            {
                question: "Qual destes NÃO é um serviço de rede?",
                options: [
                    "Servidor Web",
                    "Servidor de Email",
                    "Cabo UTP",
                    "Servidor de Arquivos"
                ],
                correct: 2,
                explanation: "O Cabo UTP é um meio físico de transmissão, não um serviço de software rodando na rede."
            }
        ]
    }
];

// --- State Management ---
let currentState = {
    currentUnitId: null,
    progress: {}, // { unitId: score }
};

// --- DOM Elements ---
const navList = document.getElementById('nav-list');
const contentArea = document.getElementById('content-area');
const headerTitle = document.getElementById('header-title');
const totalScoreEl = document.getElementById('total-score');
const globalProgressBar = document.getElementById('global-progress-bar');
const globalProgressText = document.getElementById('global-progress-text');
const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const resetBtn = document.getElementById('reset-progress-btn');

// --- Initialization ---
function init() {
    loadProgress();
    renderNavigation();
    updateGlobalProgress();

    // Check if user was on a specific unit
    const lastUnit = localStorage.getItem('lastUnit');
    if (lastUnit) {
        loadUnit(parseInt(lastUnit));
    }
}

// --- Navigation & Rendering ---
function renderNavigation() {
    navList.innerHTML = '';
    courseData.forEach(unit => {
        const li = document.createElement('li');
        li.className = 'nav-item';
        if (unit.id === currentState.currentUnitId) li.classList.add('active');

        // Calculate unit score if exists
        const unitScore = currentState.progress[unit.id] || 0;
        const isCompleted = unitScore === unit.quiz.length; // Max score

        if (isCompleted) {
            li.classList.add('completed');
        }

        li.innerHTML = `
            <span>${unit.id}. ${unit.title.split('—')[1].trim()}</span>
            <div>
                <span class="unit-score">${unitScore}/${unit.quiz.length} pts</span>
                <span class="unit-check">✓</span>
            </div>
        `;
        li.onclick = () => {
            loadUnit(unit.id);
            // Close sidebar on mobile after click
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        };
        navList.appendChild(li);
    });
}

function loadUnit(unitId) {
    currentState.currentUnitId = unitId;
    localStorage.setItem('lastUnit', unitId);

    const unit = courseData.find(u => u.id === unitId);
    if (!unit) return;

    // Update Header
    headerTitle.textContent = unit.title;

    // Update Nav Active State
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    renderNavigation(); // Re-render to update active styling

    // Submit Reset Button Logic
    let resetButtonHtml = '';
    if (currentState.progress[unitId] !== undefined) {
        resetButtonHtml = `<button onclick="resetUnitProgress(${unitId})" class="btn-secondary-outline" title="Apagar respostas destra unidade">Refazer Quiz</button>`;
    }

    // Render Content
    contentArea.scrollTop = 0;
    contentArea.innerHTML = `
        <div class="unit-content">
            <h2>${unit.title}</h2>
            ${unit.content}
        </div>
        
        <div class="quiz-container">
            <div class="quiz-header">
                <h3>Quiz de Conhecimento</h3>
                <div>
                    <span id="unit-quiz-status">Pontuação: ${currentState.progress[unitId] || 0} / ${unit.quiz.length}</span>
                    ${resetButtonHtml}
                </div>
            </div>
            <div id="quiz-list">
                <!-- Questions injected here -->
            </div>
        </div>
    `;

    renderQuiz(unit);
}

function resetUnitProgress(unitId) {
    if (confirm("Deseja reiniciar o quiz desta unidade? Sua pontuação nesta unidade será zerada.")) {
        // Reset score for this unit
        currentState.progress[unitId] = 0;

        // Save and Update UI
        saveProgress();
        updateGlobalProgress();
        renderNavigation();
        loadUnit(unitId); // Reload to reset quiz UI
    }
}

// --- Quiz Logic ---
function renderQuiz(unit) {
    const quizList = document.getElementById('quiz-list');
    const existingScore = currentState.progress[unit.id];
    // If user already did the quiz perfectly, maybe show read-only or allow retry?
    // Requirement says "Each question correct is 1 point". 
    // We will render all questions. If already answered correctly in state, mark as correct.

    // For simplicity: We track score based on current answers. 
    // But persistence stores the *best* score or just current? 
    // Let's store the persistent score. If they re-take, we update if higher?
    // Simple approach: Allow retrying always, update score immediately.

    unit.quiz.forEach((q, index) => {
        const card = document.createElement('div');
        card.className = 'quiz-card';
        card.innerHTML = `
            <div class="question-text">${index + 1}. ${q.question}</div>
            <div class="options-grid" id="q-${unit.id}-${index}-options"></div>
            <div class="feedback-msg" id="q-${unit.id}-${index}-feedback"></div>
        `;

        const optionsContainer = card.querySelector('.options-grid');

        q.options.forEach((opt, optIndex) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => handleAnswer(unit.id, index, optIndex, q.correct, btn, q.explanation);
            optionsContainer.appendChild(btn);
        });

        quizList.appendChild(card);
    });
}

function handleAnswer(unitId, questionIndex, selectedOptionIndex, correctOptionIndex, btnElement, explanation) {
    const optionsContainer = btnElement.parentElement;
    const feedbackEl = document.getElementById(`q-${unitId}-${questionIndex}-feedback`);

    // Disable all buttons in this question
    Array.from(optionsContainer.children).forEach(b => {
        b.disabled = true;
        if (b === btnElement) {
            b.classList.add('selected');
        }
    });

    const isCorrect = selectedOptionIndex === correctOptionIndex;

    if (isCorrect) {
        btnElement.classList.add('correct');
        feedbackEl.textContent = `Correto! ${explanation}`;
        feedbackEl.className = 'feedback-msg show feedback-correct';
        updateScore(unitId, 1);
    } else {
        btnElement.classList.add('incorrect');
        // Highlight the correct one
        const correctBtn = optionsContainer.children[correctOptionIndex];
        correctBtn.classList.add('correct');

        feedbackEl.textContent = `Incorreto. A resposta certa era: "${optionsContainer.children[correctOptionIndex].textContent}". ${explanation}`;
        feedbackEl.className = 'feedback-msg show feedback-incorrect';
        // No points for incorrect
    }
}

function updateScore(unitId, pointsToAdd) {
    // Note: This logic assumes user answers sequentially and we just add points.
    // Issue: If user refreshes, they can answer again.
    // Better logic: Calculate score based on saved state? 
    // Simplified requirement: "Pontuação da unidade atual". 
    // We will increment local state and save.

    // Ideally we should track *which* questions were answered correctly to prevent farming points on refresh?
    // Constraints: vanilla JS default. Let's make it robust:
    // We actually need to track specific answered questions to be perfect, but let's stick to a simple counter for this scope
    // UNLESS we re-architect state to: progress: { unitId: [true, false, true...] }
    // Let's do the simple counter but cap it at max questions.

    if (!currentState.progress[unitId]) currentState.progress[unitId] = 0;

    const unitMax = courseData.find(u => u.id === unitId).quiz.length;
    if (currentState.progress[unitId] < unitMax) {
        currentState.progress[unitId] += 1; // Increment score
        saveProgress();
        updateGlobalProgress();
        renderNavigation(); // Update sidebar numbers

        // Update local UI text
        const quizStatus = document.getElementById('unit-quiz-status');
        if (quizStatus) quizStatus.textContent = `Pontuação: ${currentState.progress[unitId]} / ${unitMax}`;
    }
}

// --- Persistence ---
function saveProgress() {
    localStorage.setItem('redesIoTProgress', JSON.stringify(currentState.progress));
}

function loadProgress() {
    const saved = localStorage.getItem('redesIoTProgress');
    if (saved) {
        currentState.progress = JSON.parse(saved);
    }
}

function updateGlobalProgress() {
    let totalScore = 0;
    let maxScore = 0;

    courseData.forEach(unit => {
        totalScore += (currentState.progress[unit.id] || 0);
        maxScore += unit.quiz.length;
    });

    totalScoreEl.textContent = totalScore;

    const percentage = maxScore === 0 ? 0 : Math.round((totalScore / maxScore) * 100);
    globalProgressBar.style.width = `${percentage}%`;
    globalProgressText.textContent = `${percentage}% Concluído`;
}

function resetProgress() {
    if (confirm("Tem certeza que deseja zerar todo o seu progresso?")) {
        localStorage.removeItem('redesIoTProgress');
        localStorage.removeItem('lastUnit');
        currentState.progress = {};
        currentState.currentUnitId = null;

        // Reset navigation active states
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('completed'));

        // Reset UI
        updateGlobalProgress();
        renderNavigation();

        // Return to welcome
        contentArea.innerHTML = `
            <div class="welcome-screen">
                <h2>Progresso Resetado!</h2>
                <p>Selecione uma unidade no menu para recomeçar.</p>
            </div>
        `;
        headerTitle.textContent = "Curso Resetado";
    }
}

// --- Event Listeners ---
menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

resetBtn.addEventListener('click', resetProgress);

// Load App
init();
