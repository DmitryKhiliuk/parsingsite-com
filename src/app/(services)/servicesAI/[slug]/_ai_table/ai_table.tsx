import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";

export const AiTable = ({data}: {data: any}) => {

    const products: any = Object.values(data.rows)

    return (
        <div>
            <DataTable
                value={products}
                style={{ borderRadius: 20, overflow: 'hidden', fontSize: 16, border: '1px solid #E5E7EB' }}
                tableStyle={{ borderRadius: 20, overflow: 'hidden' }}
            >
                {Object.values(data.columns).map((column: any, index) => {
                        return <Column key={index} field={column.field} header={column.header} headerStyle={{background: '#F4F4F6', color: '#000', fontSize: 16}} bodyStyle={{fontSize: 16}}/>
                    }
                )}
            </DataTable>
        </div>
    );
};
