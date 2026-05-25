class QueryBuilder {

    buildQuery(filters) {

        let query = [];

        Object.entries(filters).forEach(([key, values]) => {

            if (values.length) {
                query.push(`${key}: ${values.join(', ')}`);
            }

        });

        return query.join(' | ');
    }
}

const queryBuilder = new QueryBuilder();