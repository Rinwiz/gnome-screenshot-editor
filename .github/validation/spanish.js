import GLib from 'gi://GLib';
import {ev, sleep, run, SETUP} from './lib.js';

run(async () => {
    await ev(SETUP);
    await ev('Main.overview.hide(); return 1;');
    await sleep(6500);
    await ev('await T.key(Clutter.KEY_Print); return 1;');
    await sleep(1200);
    const label = await ev(`const ui = Main.screenshotUI;
        const b = ui._showPointerButtonContainer.get_children()
            .find(b => b !== ui._showPointerButton && b.icon_name === 'document-edit-symbolic');
        return {visible: b?.visible, name: b?.accessible_name};`);
    if (!label.visible || label.name !== 'Editar tras capturar')
        throw new Error('Spanish pencil label: ' + JSON.stringify(label));
    print('PASS Spanish native pencil accessible label: ' + label.name);
    await ev(`const ui = Main.screenshotUI;
        const b = ui._showPointerButtonContainer.get_children()
            .find(b => b !== ui._showPointerButton && b.icon_name === 'document-edit-symbolic');
        const [x,y] = b.get_transformed_position(); const [w,h] = b.get_transformed_size();
        await T.move(x+w/2,y+h/2); return 1;`);
    await sleep(1800);
    await ev(`return T.shot('${GLib.getenv('E2E_DIR')}/shots/spanish-pencil.png');`);
    await ev('await T.move(100, 100); return 1;');
    await sleep(1200);
    await ev(`return T.shot('${GLib.getenv('E2E_DIR')}/shots/spanish-pencil-on.png');`);
    await ev(`const ui = Main.screenshotUI;
        const b = ui._showPointerButtonContainer.get_children()
            .find(b => b !== ui._showPointerButton && b.icon_name === 'document-edit-symbolic');
        const [x,y] = b.get_transformed_position(); const [w,h] = b.get_transformed_size();
        await T.click(x+w/2,y+h/2); await T.move(100,100);
        if (b.checked) throw new Error('pencil still checked');
        return 1;`);
    await sleep(1200);
    await ev(`return T.shot('${GLib.getenv('E2E_DIR')}/shots/spanish-pencil-off.png');`);
    await ev('await T.key(Clutter.KEY_Escape); return 1;');
});
