$(document).ready(function(){  

    $('form').on('submit', function(e){
        e.preventDefault();

        const nomeDaTarefa = $('#nome-tarefa').val();

        const novaTarefa = $('<li></li>');

        novaTarefa.text(nomeDaTarefa);

        novaTarefa.click(function(){
            novaTarefa.toggleClass('tarefa-concluida');
        });

        novaTarefa.appendTo('ol');

        $('#nome-tarefa').val('');
    });
});