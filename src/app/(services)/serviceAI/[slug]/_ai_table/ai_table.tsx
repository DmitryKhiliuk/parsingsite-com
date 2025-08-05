import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";

const products = [
    {
        code: 'f230fh0g3',
        name: 'Bamboo Watch',
        category: 'Accessories',
        quantity: 24
    },
    {
        code: 'nvklal433',
        name: 'Black Watch',
        category: 'Accessories',
        quantity: 12
    },
    {
        code: 'zz21cz3c1',
        name: 'Blue Band',
        category: 'Fitness',
        quantity: 32
    },
    {
        code: 'ij23n4v5c6',
        name: 'Red Band',
        category: 'Fitness',
        quantity: 5
    }
]

export const AiTable = () => {
    return (
        <div>
            <DataTable
                value={products}
                style={{ borderRadius: 20, overflow: 'hidden', fontSize: 16, border: '1px solid #E5E7EB' }}
                tableStyle={{ borderRadius: 20, overflow: 'hidden' }}
            >
                <Column field="code" header="Code" headerStyle={{background: '#F4F4F6', color: '#000', fontSize: 16}} bodyStyle={{fontSize: 16}}/>
                <Column field="name" header="Name" headerStyle={{background: '#F4F4F6', color: '#000', fontSize: 16, marginLeft: 20}} bodyStyle={{fontSize: 16}}/>
                <Column field="category" header="Category" headerStyle={{background: '#F4F4F6', color: '#000', fontSize: 16, textAlign: 'center'}} bodyStyle={{fontSize: 16}}/>
                <Column field="quantity" header="Quantity" headerStyle={{background: '#F4F4F6', color: '#000', fontSize: 16, textAlign: 'center'}} bodyStyle={{fontSize: 16}}/>
            </DataTable>
        </div>
    );
};
