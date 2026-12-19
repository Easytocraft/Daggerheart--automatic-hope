/**
 * Daggerheart — Автоматическая Надежда
 *
 * Включает встроенную автоматизацию Foundryborne Daggerheart:
 *   hopeFear.gm      = true
 *   hopeFear.players = true
 *
 * Начисление выполняет сама система Daggerheart. Это предотвращает
 * повторное начисление ресурса отдельным обработчиком модуля.
 */
Hooks.once("ready", async () => {
    if (!game.user.isGM) return;

    const SYSTEM_ID = "daggerheart";
    const AUTOMATION_KEY = "Automation";

    try {
        const current = game.settings.get(SYSTEM_ID, AUTOMATION_KEY);
        const data = current?.toObject
            ? current.toObject()
            : foundry.utils.deepClone(current);

        if (!data || !data.hopeFear) {
            console.error(
                "Daggerheart Auto Hope | Не удалось прочитать настройки автоматизации Daggerheart."
            );
            return;
        }

        // Не перезаписываем остальные параметры автоматизации.
        if (data.hopeFear.gm === true && data.hopeFear.players === true) return;

        data.hopeFear.gm = true;
        data.hopeFear.players = true;

        await game.settings.set(SYSTEM_ID, AUTOMATION_KEY, data);

        console.info(
            "Daggerheart Auto Hope | Автоматическое начисление Надежды включено для ГМа и игроков."
        );
        ui.notifications.info(
            "Daggerheart: автоматическое начисление Надежды включено."
        );
    } catch (error) {
        console.error("Daggerheart Auto Hope | Ошибка настройки:", error);
        ui.notifications.error(
            "Daggerheart: не удалось включить автоматическое начисление Надежды. Проверьте консоль."
        );
    }
});
