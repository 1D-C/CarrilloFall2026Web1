function dragElement(terrariumElement) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    terrariumElement.onpointerdown = pointerDrag;

    function pointerDrag(e) {
        e.preventDefault();
        console.log(e);
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onpointermove = elementDrag;
        document.onpointerup = stopElementDrag;
    }

    function elementDrag(e) {
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        terrariumElement.style.top = (terrariumElement.offsetTop - pos2) + 'px';
        terrariumElement.style.left = (terrariumElement.offsetLeft - pos1) + 'px';
    }

    function stopElementDrag() {
        document.onpointerup = null;
        document.onpointermove = null;
    }
}

dragElement(document.getElementById('1'));
dragElement(document.getElementById('2'));
dragElement(document.getElementById('3'));
dragElement(document.getElementById('4'));
dragElement(document.getElementById('5'));
dragElement(document.getElementById('6'));
dragElement(document.getElementById('7'));
dragElement(document.getElementById('8'));
dragElement(document.getElementById('9'));
dragElement(document.getElementById('10'));
dragElement(document.getElementById('11'));
dragElement(document.getElementById('12'));
dragElement(document.getElementById('13'));
dragElement(document.getElementById('14'));
