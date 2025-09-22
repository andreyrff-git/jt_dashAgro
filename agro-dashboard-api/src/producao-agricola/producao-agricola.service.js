"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProducaoAgricolaService = void 0;
var common_1 = require("@nestjs/common");
var rxjs_1 = require("rxjs");
// Mapeamento de culturas para os códigos da API do SIDRA (Tabela 1612, Classificação c11255)
// Este mapa pode ser expandido com mais culturas conforme necessário.
var CULTURAS_MAP = {
    'soja': '103',
    'milho': '47',
    'cafe': '21',
    'cana': '18', // Cana-de-açúcar
    'feijao': '35',
    'arroz': '11',
};
var ProducaoAgricolaService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var ProducaoAgricolaService = _classThis = /** @class */ (function () {
        function ProducaoAgricolaService_1(httpService, configService) {
            this.httpService = httpService;
            this.configService = configService;
            this.logger = new common_1.Logger(ProducaoAgricolaService.name);
            this.SIDRA_API_BASE_URL = this.configService.get('SIDRA_API_BASE_URL');
            if (!this.SIDRA_API_BASE_URL) {
                throw new Error('SIDRA_API_BASE_URL não está definida no arquivo .env');
            }
        }
        ProducaoAgricolaService_1.prototype.getProducao = function (ano, cultura) {
            return __awaiter(this, void 0, void 0, function () {
                var culturaId, url, response, dadosProcessados, error_1;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            culturaId = CULTURAS_MAP[cultura.toLowerCase()];
                            if (!culturaId) {
                                throw new common_1.HttpException("Cultura '".concat(cultura, "' n\u00E3o \u00E9 suportada ou \u00E9 inv\u00E1lida."), common_1.HttpStatus.BAD_REQUEST);
                            }
                            url = "".concat(this.SIDRA_API_BASE_URL, "/v/214,216/p/").concat(ano, "/c11255/").concat(culturaId, "/n6/all");
                            this.logger.log("Consultando SIDRA API: ".concat(url));
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 3, , 4]);
                            return [4 /*yield*/, (0, rxjs_1.firstValueFrom)(this.httpService.get(url).pipe((0, rxjs_1.map)(function (res) { return res.data; })))];
                        case 2:
                            response = _a.sent();
                            dadosProcessados = this.normalizarDadosSidra(response);
                            return [2 /*return*/, {
                                    filtros: { ano: ano, cultura: cultura },
                                    dados: dadosProcessados,
                                }];
                        case 3:
                            error_1 = _a.sent();
                            this.logger.error("Falha ao buscar dados do SIDRA para ano ".concat(ano, " e cultura ").concat(cultura), error_1.stack);
                            // Lança um erro HTTP claro para o cliente
                            throw new common_1.HttpException('Não foi possível obter os dados do IBGE. Verifique os parâmetros ou tente novamente mais tarde.', common_1.HttpStatus.SERVICE_UNAVAILABLE);
                        case 4: return [2 /*return*/];
                    }
                });
            });
        };
        // MÉTODO PRIVADO PARA TRANSFORMAR OS DADOS DO SIDRA
        ProducaoAgricolaService_1.prototype.normalizarDadosSidra = function (dados) {
            if (!dados || dados.length <= 1) {
                // Retorna um array vazio se a API não retornar dados (além do cabeçalho)
                return [];
            }
            // O primeiro item do array do SIDRA é sempre o cabeçalho descritivo
            var cabecalho = dados[0];
            // O restante do array (a partir do índice 1) contém os dados
            var corpo = dados.slice(1);
            var dadosMapeados = corpo.map(function (item) {
                // Exemplo de limpeza: 'Abadiânia (GO)' -> 'Abadiânia'
                var nomeMunicipioLimpo = item['D3N'].split(' (')[0];
                return {
                    municipioId: item['D3C'], // Código do Município
                    municipioNome: nomeMunicipioLimpo, // Nome do Município
                    variavelId: item['V'], // Código da Variável (ex: 214)
                    variavelNome: item['V D'], // Nome da Variável (ex: 'Quantidade produzida')
                    unidade: cabecalho['M D'], // Unidade de medida (ex: 'Toneladas')
                    valor: Number(item['V']), // O valor numérico da variável
                };
            });
            // Filtra registros onde o valor não é um número válido (IBGE retorna '...' ou '-')
            return dadosMapeados.filter(function (item) { return !isNaN(item.valor); });
        };
        return ProducaoAgricolaService_1;
    }());
    __setFunctionName(_classThis, "ProducaoAgricolaService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        ProducaoAgricolaService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return ProducaoAgricolaService = _classThis;
}();
exports.ProducaoAgricolaService = ProducaoAgricolaService;
