"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetStreamingDeeplinkUseCase = void 0;
const AppError_1 = require("../errors/AppError");
class GetStreamingDeeplinkUseCase {
    execute(input) {
        const provider = input.provider.trim().toLowerCase();
        const encodedTitle = encodeURIComponent(input.title?.trim() ?? "");
        if (!encodedTitle) {
            throw new AppError_1.AppError("Informe o title para gerar deeplink.", 400);
        }
        const links = {
            netflix: {
                provider: "netflix",
                webUrl: `https://www.netflix.com/search?q=${encodedTitle}`,
                appUrl: `nflx://www.netflix.com/search?q=${encodedTitle}`
            },
            amazon: {
                provider: "amazon",
                webUrl: `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${encodedTitle}`,
                appUrl: `primevideo://search?phrase=${encodedTitle}`
            },
            prime: {
                provider: "amazon",
                webUrl: `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${encodedTitle}`,
                appUrl: `primevideo://search?phrase=${encodedTitle}`
            },
            "prime-video": {
                provider: "amazon",
                webUrl: `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${encodedTitle}`,
                appUrl: `primevideo://search?phrase=${encodedTitle}`
            },
            disney: {
                provider: "disney",
                webUrl: `https://www.disneyplus.com/search/${encodedTitle}`,
                appUrl: `disneyplus://search/${encodedTitle}`
            },
            "disney-plus": {
                provider: "disney",
                webUrl: `https://www.disneyplus.com/search/${encodedTitle}`,
                appUrl: `disneyplus://search/${encodedTitle}`
            },
            youtube: {
                provider: "youtube",
                webUrl: `https://www.youtube.com/results?search_query=${encodedTitle}`,
                appUrl: `youtube://results?search_query=${encodedTitle}`
            }
        };
        const deeplink = links[provider];
        if (!deeplink) {
            throw new AppError_1.AppError("Provider sem suporte a deeplink. Use: netflix, amazon, disney ou youtube.", 400);
        }
        return deeplink;
    }
}
exports.GetStreamingDeeplinkUseCase = GetStreamingDeeplinkUseCase;
