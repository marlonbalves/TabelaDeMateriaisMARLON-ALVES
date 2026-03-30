const cds = require('@sap/cds');
module.exports = cds.service.impl(async function() {
    
    const { Material } = this.entities;
    
    //  FUNÇÃO: Filtro de Materiais 
    this.on('filterMaterials', async (req) => {
        const { quantidade } = req.data;
        
        // Validar quantidade
        if (!quantidade || quantidade <= 0) {
            req.error(400, 'Quantidade deve ser maior que zero');
        }
        
        // Buscar materiais limitados pela quantidade
        const materiais = await SELECT.from(Material)
            .limit(quantidade)
            .orderBy('ID');
        
        return materiais;
    });
    
    //  ACTION: Adicionar Material 
    this.on('createMaterial', async (req) => {
        const { NumMat, Nome, Descr } = req.data;
        
        // Validar campos obrigatórios
        if (!NumMat || !Nome || !Descr) {
            return {
                success: false,
                message: 'Todos os campos são obrigatórios (NumMat, Nome, Descr)',
                material: null
            };
        }
        
        // Verificar se NumMat já existe
        const materialExistente = await SELECT.one
            .from(Material)
            .where({ NumMat: NumMat });
        
        if (materialExistente) {
            return {
                success: false,
                message: `Material com NumMat ${NumMat} já está cadastrado`,
                material: null
            };
        }
        
        // Buscar o último ID para gerar o próximo sequencial
        const ultimoMaterial = await SELECT.one
            .from(Material)
            .orderBy('ID desc');
        
        const newID = ultimoMaterial ? ultimoMaterial.ID + 1 : 1;
        
        // Criar novo material
        const oNewMaterial = {
            ID: newID,
            NumMat: NumMat,
            Nome: Nome,
            Descr: Descr
        };
        
        try {
            await INSERT.into(Material).entries(oNewMaterial);
            
            // Buscar o material inserido para retornar
            const materialInserido = await SELECT.one
                .from(Material)
                .where({ ID: newID, NumMat: NumMat });
            
            return {
                success: true,
                message: 'Material cadastrado com sucesso!',
                material: materialInserido
            };
        } catch (error) {
            return {
                success: false,
                message: `Erro ao cadastrar material: ${error.message}`,
                material: null
            };
        }
    });
});