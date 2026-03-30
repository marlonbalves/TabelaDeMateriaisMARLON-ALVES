using {app.materiais as db} from '../db/schema';
service MaterialService @(path: '/material') {
    
    entity Material as projection on db.Material;
    
    // Função: Filtrar materiais por quantidade
    function filterMaterials(quantidade : Integer) returns array of Material;
    
    // Action: Adicionar novo material
    action createMaterial(NumMat : Integer, Nome : String, Descr : String) returns {
        success : Boolean;
        message : String;
        material : Material;
    };
}