// =============== v4.2: copa por países (duplas) ===============
function dvDblToggle(){const on=S.dv&&S.dv.dbl;return `<label class="row small" style="gap:8px;margin-top:8px;cursor:pointer"><input type="checkbox" style="width:auto" ${on?'checked':''} onchange="S.dv.dbl=this.checked;save();render()"> Jogar também as duplas (mais chance de vencer o confronto, −4 de energia)</label>`}

